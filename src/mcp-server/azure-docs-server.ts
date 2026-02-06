import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import axios from "axios";
import * as cheerio from "cheerio";

const AZURE_DOCS_SOURCES = {
  wellArchitected: "https://learn.microsoft.com/en-us/azure/well-architected/",
  architectureCenter: "https://learn.microsoft.com/en-us/azure/architecture/",
  microsoftLearn: "https://learn.microsoft.com/en-us/azure/",
};

class AzureDocsMCPServer {
  private server: Server;

  constructor() {
    this.server = new Server(
      {
        name: "azure-docs-mcp-server",
        version: "1.0.0",
      },
      {
        capabilities: {
          tools: {},
        },
      }
    );

    this.setupHandlers();
  }

  private setupHandlers() {
    this.server.setRequestHandler(ListToolsRequestSchema, async () => ({
      tools: [
        {
          name: "search_well_architected",
          description: "Search Azure Well-Architected Framework for best practices",
          inputSchema: {
            type: "object",
            properties: {
              query: { type: "string", description: "Search query" },
              pillar: {
                type: "string",
                enum: ["cost-optimization", "operational-excellence", "performance-efficiency", "reliability", "security"],
              },
            },
            required: ["query"],
          },
        },
        {
          name: "search_architecture_patterns",
          description: "Search Azure Architecture Center",
          inputSchema: {
            type: "object",
            properties: {
              query: { type: "string" },
              category: { type: "string" },
            },
            required: ["query"],
          },
        },
        {
          name: "get_service_documentation",
          description: "Get Azure service documentation",
          inputSchema: {
            type: "object",
            properties: {
              service: { type: "string" },
            },
            required: ["service"],
          },
        },
      ],
    }));

    this.server.setRequestHandler(CallToolRequestSchema, async (request) => {
      const { name, arguments: args } = request.params;

      try {
        switch (name) {
          case "search_well_architected":
            return await this.searchWellArchitected(args);
          case "search_architecture_patterns":
            return await this.searchArchitecturePatterns(args);
          case "get_service_documentation":
            return await this.getServiceDocumentation(args);
          default:
            throw new Error(`Unknown tool: ${name}`);
        }
      } catch (error: any) {
        return {
          content: [{ type: "text", text: `Error: ${error.message}` }],
        };
      }
    });
  }

  private async searchWellArchitected(args: any) {
    const { query } = args;
    return {
      content: [{
        type: "text",
        text: `Well-Architected Framework results for "${query}": [Content would be fetched from Azure docs]`
      }]
    };
  }

  private async searchArchitecturePatterns(args: any) {
    const { query } = args;
    return {
      content: [{
        type: "text",
        text: `Architecture patterns for "${query}": [Content would be fetched from Azure Architecture Center]`
      }]
    };
  }

  private async getServiceDocumentation(args: any) {
    const { service } = args;
    return {
      content: [{
        type: "text",
        text: `Documentation for Azure ${service}: [Content would be fetched from Microsoft Learn]`
      }]
    };
  }

  async run() {
    const transport = new StdioServerTransport();
    await this.server.connect(transport);
    console.error("Azure Docs MCP server running on stdio");
  }
}

const server = new AzureDocsMCPServer();
server.run();
