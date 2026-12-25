// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SearchTenantTableKnowledgeRequest extends $dara.Model {
  /**
   * @remarks
   * The database ID. This parameter is optional. If you specify this parameter, the system searches for tables within the specified database. If you do not specify this parameter, the system searches for tables across databases at the tenant level.
   * 
   * @example
   * 78459741
   */
  dbId?: string;
  /**
   * @remarks
   * The maximum number of table knowledge entries to return. Default value: 20. Maximum value: 50.
   * 
   * @example
   * 20
   */
  limit?: number;
  /**
   * @remarks
   * The name of the selected model. Only Qwen series models are supported.
   * 
   * @example
   * qwen-plus
   */
  model?: string;
  /**
   * @remarks
   * The description for searching tables by using natural language.
   * 
   * This parameter is required.
   * 
   * @example
   * Help me find tables related to user orders
   */
  query?: string;
  /**
   * @remarks
   * The session ID. This parameter is optional.
   * 
   * @example
   * 48363552-225c-4c93-aeab-ea9b9d064b96
   */
  sessionId?: string;
  static names(): { [key: string]: string } {
    return {
      dbId: 'DbId',
      limit: 'Limit',
      model: 'Model',
      query: 'Query',
      sessionId: 'SessionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbId: 'string',
      limit: 'number',
      model: 'string',
      query: 'string',
      sessionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

