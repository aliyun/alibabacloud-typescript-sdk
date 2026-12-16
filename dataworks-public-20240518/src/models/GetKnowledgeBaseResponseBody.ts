// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetKnowledgeBaseResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The read-only access role of the current caller for the knowledge base. Valid values: OWNER for owner, ADMIN for administrator, and VIEWER for viewer.
   * 
   * @example
   * OWNER
   */
  accessRole?: string;
  /**
   * @remarks
   * The creation time of the knowledge base. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1794369600000
   */
  createTime?: number;
  /**
   * @remarks
   * The description of the knowledge base. This field can be empty if no description is set.
   * 
   * @example
   * Knowledge about sales metrics, orders, and business policies
   */
  description?: string;
  /**
   * @remarks
   * The stable ID of the knowledge base, which can be used to limit the search scope.
   * 
   * @example
   * 12345678-1234-4234-8234-123456789abc
   */
  knowledgeBaseId?: string;
  /**
   * @remarks
   * The last modification time of the knowledge base. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1794373200000
   */
  modifyTime?: number;
  /**
   * @remarks
   * The name of the knowledge base.
   * 
   * @example
   * Sales knowledge base
   */
  name?: string;
  /**
   * @remarks
   * The DataWorks user ID of the knowledge base owner.
   * 
   * @example
   * 1000000000000000
   */
  owner?: string;
  /**
   * @remarks
   * The public status of the knowledge base. Only normally visible knowledge bases are returned, and the value is ACTIVE.
   * 
   * @example
   * ACTIVE
   */
  status?: string;
  /**
   * @remarks
   * The type of the knowledge base. Valid values: PERSONAL for a personal knowledge base and ENTERPRISE for an enterprise knowledge base.
   * 
   * @example
   * PERSONAL
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      accessRole: 'AccessRole',
      createTime: 'CreateTime',
      description: 'Description',
      knowledgeBaseId: 'KnowledgeBaseId',
      modifyTime: 'ModifyTime',
      name: 'Name',
      owner: 'Owner',
      status: 'Status',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessRole: 'string',
      createTime: 'number',
      description: 'string',
      knowledgeBaseId: 'string',
      modifyTime: 'number',
      name: 'string',
      owner: 'string',
      status: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetKnowledgeBaseResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business error code. This field may be omitted when the request is successful. If the request fails, the common error response protocol is followed.
   * 
   * @example
   * InvalidParameter
   */
  code?: string;
  /**
   * @remarks
   * The public configuration information of the target knowledge base.
   */
  data?: GetKnowledgeBaseResponseBodyData;
  /**
   * @remarks
   * The readable description of the business error. This field may be omitted when the request is successful. When troubleshooting a failure, provide the RequestId as well.
   * 
   * @example
   * The request parameters are invalid.
   */
  message?: string;
  /**
   * @remarks
   * The unique identifier of the request, which can be used to troubleshoot issues.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is successful.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: GetKnowledgeBaseResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

