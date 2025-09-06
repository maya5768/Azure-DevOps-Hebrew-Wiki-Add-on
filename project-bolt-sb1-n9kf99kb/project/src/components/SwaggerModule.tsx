import React from 'react';
import SwaggerUI from 'swagger-ui-react';
import 'swagger-ui-react/swagger-ui.css';
import { FileText, Code, Server } from 'lucide-react';

// Swagger specification for the Wiki API
const swaggerSpec = {
  openapi: '3.0.0',
  info: {
    title: 'Azure DevOps Hebrew Wiki API',
    version: '1.0.0',
    description: 'API מקיף לניהול ויקי עברי עבור Azure DevOps',
    contact: {
      name: 'צוות הפיתוח',
      email: 'dev-team@company.com'
    },
    license: {
      name: 'MIT',
      url: 'https://opensource.org/licenses/MIT'
    }
  },
  servers: [
    {
      url: 'https://api.wiki.company.com/v1',
      description: 'שרת ייצור'
    },
    {
      url: 'https://staging-api.wiki.company.com/v1',
      description: 'שרת בדיקות'
    },
    {
      url: 'http://localhost:3000/api/v1',
      description: 'שרת פיתוח מקומי'
    }
  ],
  tags: [
    {
      name: 'Pages',
      description: 'ניהול דפי ויקי'
    },
    {
      name: 'Comments',
      description: 'מערכת תגובות'
    },
    {
      name: 'Attachments',
      description: 'ניהול קבצים מצורפים'
    },
    {
      name: 'Search',
      description: 'חיפוש בתוכן'
    },
    {
      name: 'Collaboration',
      description: 'שיתוף פעולה'
    },
    {
      name: 'Versions',
      description: 'ניהול גרסאות'
    }
  ],
  paths: {
    '/pages': {
      get: {
        tags: ['Pages'],
        summary: 'קבלת רשימת דפים',
        description: 'מחזיר רשימה של כל דפי הויקי עם מידע בסיסי',
        parameters: [
          {
            name: 'page',
            in: 'query',
            description: 'מספר עמוד',
            required: false,
            schema: {
              type: 'integer',
              default: 1
            }
          },
          {
            name: 'limit',
            in: 'query',
            description: 'מספר תוצאות לעמוד',
            required: false,
            schema: {
              type: 'integer',
              default: 20,
              maximum: 100
            }
          },
          {
            name: 'search',
            in: 'query',
            description: 'חיפוש בכותרות הדפים',
            required: false,
            schema: {
              type: 'string'
            }
          }
        ],
        responses: {
          '200': {
            description: 'רשימת דפים הוחזרה בהצלחה',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    pages: {
                      type: 'array',
                      items: {
                        $ref: '#/components/schemas/PageSummary'
                      }
                    },
                    pagination: {
                      $ref: '#/components/schemas/Pagination'
                    }
                  }
                }
              }
            }
          },
          '400': {
            description: 'בקשה לא תקינה'
          },
          '500': {
            description: 'שגיאת שרת'
          }
        }
      },
      post: {
        tags: ['Pages'],
        summary: 'יצירת דף חדש',
        description: 'יוצר דף ויקי חדש עם תוכן ומטא-דאטה',
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/CreatePageRequest'
              }
            }
          }
        },
        responses: {
          '201': {
            description: 'הדף נוצר בהצלחה',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Page'
                }
              }
            }
          },
          '400': {
            description: 'נתונים לא תקינים'
          },
          '401': {
            description: 'לא מורשה'
          },
          '409': {
            description: 'דף עם שם זה כבר קיים'
          }
        },
        security: [
          {
            bearerAuth: []
          }
        ]
      }
    },
    '/pages/{pageId}': {
      get: {
        tags: ['Pages'],
        summary: 'קבלת דף ספציפי',
        description: 'מחזיר את התוכן המלא של דף ויקי',
        parameters: [
          {
            name: 'pageId',
            in: 'path',
            required: true,
            description: 'מזהה הדף',
            schema: {
              type: 'string'
            }
          },
          {
            name: 'version',
            in: 'query',
            description: 'גרסה ספציפית של הדף',
            required: false,
            schema: {
              type: 'string'
            }
          }
        ],
        responses: {
          '200': {
            description: 'הדף הוחזר בהצלחה',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Page'
                }
              }
            }
          },
          '404': {
            description: 'הדף לא נמצא'
          }
        }
      },
      put: {
        tags: ['Pages'],
        summary: 'עדכון דף',
        description: 'מעדכן את התוכן או המטא-דאטה של דף קיים',
        parameters: [
          {
            name: 'pageId',
            in: 'path',
            required: true,
            description: 'מזהה הדף',
            schema: {
              type: 'string'
            }
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/UpdatePageRequest'
              }
            }
          }
        },
        responses: {
          '200': {
            description: 'הדף עודכן בהצלחה',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Page'
                }
              }
            }
          },
          '400': {
            description: 'נתונים לא תקינים'
          },
          '401': {
            description: 'לא מורשה'
          },
          '404': {
            description: 'הדף לא נמצא'
          },
          '409': {
            description: 'קונפליקט בגרסאות'
          }
        },
        security: [
          {
            bearerAuth: []
          }
        ]
      },
      delete: {
        tags: ['Pages'],
        summary: 'מחיקת דף',
        description: 'מוחק דף ויקי (מחיקה רכה)',
        parameters: [
          {
            name: 'pageId',
            in: 'path',
            required: true,
            description: 'מזהה הדף',
            schema: {
              type: 'string'
            }
          }
        ],
        responses: {
          '204': {
            description: 'הדף נמחק בהצלחה'
          },
          '401': {
            description: 'לא מורשה'
          },
          '404': {
            description: 'הדף לא נמצא'
          }
        },
        security: [
          {
            bearerAuth: []
          }
        ]
      }
    },
    '/pages/{pageId}/comments': {
      get: {
        tags: ['Comments'],
        summary: 'קבלת תגובות לדף',
        description: 'מחזיר את כל התגובות של דף ספציפי',
        parameters: [
          {
            name: 'pageId',
            in: 'path',
            required: true,
            description: 'מזהה הדף',
            schema: {
              type: 'string'
            }
          }
        ],
        responses: {
          '200': {
            description: 'תגובות הוחזרו בהצלחה',
            content: {
              'application/json': {
                schema: {
                  type: 'array',
                  items: {
                    $ref: '#/components/schemas/Comment'
                  }
                }
              }
            }
          }
        }
      },
      post: {
        tags: ['Comments'],
        summary: 'הוספת תגובה',
        description: 'מוסיף תגובה חדשה לדף',
        parameters: [
          {
            name: 'pageId',
            in: 'path',
            required: true,
            description: 'מזהה הדף',
            schema: {
              type: 'string'
            }
          }
        ],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/CreateCommentRequest'
              }
            }
          }
        },
        responses: {
          '201': {
            description: 'התגובה נוספה בהצלחה',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Comment'
                }
              }
            }
          }
        },
        security: [
          {
            bearerAuth: []
          }
        ]
      }
    },
    '/search': {
      get: {
        tags: ['Search'],
        summary: 'חיפוש בתוכן',
        description: 'מבצע חיפוש מתקדם בכל תוכן הויקי',
        parameters: [
          {
            name: 'q',
            in: 'query',
            required: true,
            description: 'מחרוזת החיפוש',
            schema: {
              type: 'string'
            }
          },
          {
            name: 'type',
            in: 'query',
            description: 'סוג התוכן לחיפוש',
            schema: {
              type: 'string',
              enum: ['pages', 'comments', 'attachments', 'all'],
              default: 'all'
            }
          },
          {
            name: 'author',
            in: 'query',
            description: 'חיפוש לפי מחבר',
            schema: {
              type: 'string'
            }
          },
          {
            name: 'dateFrom',
            in: 'query',
            description: 'תאריך התחלה',
            schema: {
              type: 'string',
              format: 'date'
            }
          },
          {
            name: 'dateTo',
            in: 'query',
            description: 'תאריך סיום',
            schema: {
              type: 'string',
              format: 'date'
            }
          }
        ],
        responses: {
          '200': {
            description: 'תוצאות החיפוש',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/SearchResults'
                }
              }
            }
          }
        }
      }
    }
  },
  components: {
    schemas: {
      Page: {
        type: 'object',
        properties: {
          id: {
            type: 'string',
            description: 'מזהה ייחודי של הדף'
          },
          title: {
            type: 'string',
            description: 'כותרת הדף'
          },
          content: {
            type: 'string',
            description: 'תוכן הדף ב-HTML'
          },
          author: {
            type: 'string',
            description: 'מחבר הדף'
          },
          createdAt: {
            type: 'string',
            format: 'date-time',
            description: 'תאריך יצירה'
          },
          updatedAt: {
            type: 'string',
            format: 'date-time',
            description: 'תאריך עדכון אחרון'
          },
          version: {
            type: 'string',
            description: 'גרסה נוכחית'
          },
          tags: {
            type: 'array',
            items: {
              type: 'string'
            },
            description: 'תגיות הדף'
          },
          path: {
            type: 'string',
            description: 'נתיב הדף בעץ הויקי'
          }
        },
        required: ['id', 'title', 'content', 'author', 'createdAt']
      },
      PageSummary: {
        type: 'object',
        properties: {
          id: {
            type: 'string'
          },
          title: {
            type: 'string'
          },
          author: {
            type: 'string'
          },
          updatedAt: {
            type: 'string',
            format: 'date-time'
          },
          path: {
            type: 'string'
          }
        }
      },
      CreatePageRequest: {
        type: 'object',
        properties: {
          title: {
            type: 'string',
            description: 'כותרת הדף'
          },
          content: {
            type: 'string',
            description: 'תוכן הדף'
          },
          tags: {
            type: 'array',
            items: {
              type: 'string'
            },
            description: 'תגיות'
          },
          path: {
            type: 'string',
            description: 'נתיב בעץ הויקי'
          }
        },
        required: ['title', 'content']
      },
      UpdatePageRequest: {
        type: 'object',
        properties: {
          title: {
            type: 'string'
          },
          content: {
            type: 'string'
          },
          tags: {
            type: 'array',
            items: {
              type: 'string'
            }
          },
          version: {
            type: 'string',
            description: 'גרסה נוכחית (למניעת קונפליקטים)'
          }
        }
      },
      Comment: {
        type: 'object',
        properties: {
          id: {
            type: 'string'
          },
          pageId: {
            type: 'string'
          },
          author: {
            type: 'string'
          },
          content: {
            type: 'string'
          },
          createdAt: {
            type: 'string',
            format: 'date-time'
          },
          likes: {
            type: 'integer'
          },
          parentId: {
            type: 'string',
            description: 'מזהה תגובת האב (לתגובות מקוננות)'
          }
        }
      },
      CreateCommentRequest: {
        type: 'object',
        properties: {
          content: {
            type: 'string'
          },
          parentId: {
            type: 'string'
          }
        },
        required: ['content']
      },
      SearchResults: {
        type: 'object',
        properties: {
          results: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                id: {
                  type: 'string'
                },
                type: {
                  type: 'string',
                  enum: ['page', 'comment', 'attachment']
                },
                title: {
                  type: 'string'
                },
                excerpt: {
                  type: 'string'
                },
                score: {
                  type: 'number'
                }
              }
            }
          },
          total: {
            type: 'integer'
          }
        }
      },
      Pagination: {
        type: 'object',
        properties: {
          page: {
            type: 'integer'
          },
          limit: {
            type: 'integer'
          },
          total: {
            type: 'integer'
          },
          totalPages: {
            type: 'integer'
          }
        }
      },
      Error: {
        type: 'object',
        properties: {
          error: {
            type: 'string'
          },
          message: {
            type: 'string'
          },
          code: {
            type: 'integer'
          }
        }
      }
    },
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT'
      }
    }
  }
};

export function SwaggerModule() {
  return (
    <div className="h-full flex flex-col bg-white">
      {/* Swagger Header */}
      <div className="border-b border-gray-200 p-6">
        <div className="flex items-center space-x-reverse space-x-3">
          <Code className="w-6 h-6 text-blue-600" />
          <h2 className="text-xl font-semibold text-gray-900">תיעוד API - Swagger</h2>
          <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm">
            OpenAPI 3.0
          </span>
        </div>
        <p className="text-gray-600 mt-2">
          תיעוד מקיף של ה-API עבור ויקי Azure DevOps עברי
        </p>
      </div>

      {/* API Info Cards */}
      <div className="p-6 bg-gray-50 border-b border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-reverse space-x-2 mb-2">
              <Server className="w-5 h-5 text-green-600" />
              <span className="font-semibold">שרתים זמינים</span>
            </div>
            <div className="text-sm text-gray-600">
              <div>🟢 ייצור: api.wiki.company.com</div>
              <div>🟡 בדיקות: staging-api.wiki.company.com</div>
              <div>🔵 פיתוח: localhost:3000</div>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-reverse space-x-2 mb-2">
              <FileText className="w-5 h-5 text-blue-600" />
              <span className="font-semibold">קטגוריות API</span>
            </div>
            <div className="text-sm text-gray-600">
              <div>📄 דפים (Pages)</div>
              <div>💬 תגובות (Comments)</div>
              <div>📎 קבצים (Attachments)</div>
              <div>🔍 חיפוש (Search)</div>
            </div>
          </div>
          
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-reverse space-x-2 mb-2">
              <span className="w-5 h-5 text-purple-600">🔐</span>
              <span className="font-semibold">אבטחה</span>
            </div>
            <div className="text-sm text-gray-600">
              <div>🔑 JWT Bearer Token</div>
              <div>🛡️ OAuth 2.0</div>
              <div>📋 הרשאות מבוססות תפקידים</div>
            </div>
          </div>
        </div>
      </div>

      {/* Swagger UI */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full" dir="ltr">
          <SwaggerUI
            spec={swaggerSpec}
            docExpansion="list"
            defaultModelsExpandDepth={2}
            defaultModelExpandDepth={2}
            displayOperationId={false}
            displayRequestDuration={true}
            filter={true}
            showExtensions={true}
            showCommonExtensions={true}
            tryItOutEnabled={true}
            requestInterceptor={(request) => {
              // Add custom headers or modify requests
              request.headers['Accept-Language'] = 'he-IL,he;q=0.9,en;q=0.8';
              return request;
            }}
            responseInterceptor={(response) => {
              // Handle responses
              return response;
            }}
          />
        </div>
      </div>
    </div>
  );
}