// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AssetAnswerSSERequest extends $dara.Model {
  /**
   * @remarks
   * The database ID. This parameter is optional. If you specify this parameter, the Q&A is performed within the specified database. If you do not specify this parameter, tenant-level cross-database global Q&A is performed. You can call the [ListDatabases](https://help.aliyun.com/document_detail/141873.html) operation to obtain the database ID.
   * 
   * @example
   * 78459741
   */
  dbId?: string;
  /**
   * @remarks
   * The name of the selected model. Only Qwen series models are supported.
   * 
   * @example
   * qwen-max
   */
  model?: string;
  /**
   * @remarks
   * The natural language question from the user.
   * 
   * This parameter is required.
   * 
   * @example
   * Find the user table
   */
  query?: string;
  /**
   * @remarks
   * The request ID for the current Q&A round. This ID is used in the requestId field of SSE events.
   * 
   * @example
   * test_001
   */
  queryId?: string;
  /**
   * @remarks
   * The session ID. This ID is used to associate the context of multi-turn conversations.
   * 
   * @example
   * 48363552-225c-4c93-aeab-ea9b9d064b96
   */
  sessionId?: string;
  static names(): { [key: string]: string } {
    return {
      dbId: 'DbId',
      model: 'Model',
      query: 'Query',
      queryId: 'QueryId',
      sessionId: 'SessionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dbId: 'string',
      model: 'string',
      query: 'string',
      queryId: 'string',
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

