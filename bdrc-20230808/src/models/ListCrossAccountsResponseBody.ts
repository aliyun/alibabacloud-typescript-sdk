// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListCrossAccountsResponseBodyDataContent extends $dara.Model {
  /**
   * @remarks
   * The creation time. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1773738311
   */
  createdTime?: number;
  /**
   * @remarks
   * The management mode.
   * 
   * @example
   * MANUAL
   */
  managementMode?: string;
  /**
   * @remarks
   * The ID of the parent target that triggers the automatic management of the current target. This parameter takes effect only when ManagementMode is set to AUTO.
   * 
   * @example
   * r-***
   */
  parentTargetId?: string;
  /**
   * @remarks
   * The ID of the cross-account management target.
   * 
   * @example
   * 123***7890
   */
  targetId?: string;
  /**
   * @remarks
   * The type of the cross-account management target.
   * 
   * @example
   * ACCOUNT
   */
  targetType?: string;
  static names(): { [key: string]: string } {
    return {
      createdTime: 'CreatedTime',
      managementMode: 'ManagementMode',
      parentTargetId: 'ParentTargetId',
      targetId: 'TargetId',
      targetType: 'TargetType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdTime: 'number',
      managementMode: 'string',
      parentTargetId: 'string',
      targetId: 'string',
      targetType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCrossAccountsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The response content.
   */
  content?: ListCrossAccountsResponseBodyDataContent[];
  /**
   * @remarks
   * The maximum number of results requested.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token.
   * 
   * @example
   * eKDyCM0zFQ5op7jVMWmNNA==
   */
  nextToken?: string;
  /**
   * @remarks
   * The total number of results.
   * 
   * @example
   * 100
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: { 'type': 'array', 'itemType': ListCrossAccountsResponseBodyDataContent },
      maxResults: 'number',
      nextToken: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.content)) {
      $dara.Model.validateArray(this.content);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListCrossAccountsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  data?: ListCrossAccountsResponseBodyData;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 5B2F09BF-CEBD-5A7E-AC01-E7F86169A5E5
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: ListCrossAccountsResponseBodyData,
      requestId: 'string',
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

