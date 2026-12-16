// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListParameterVersionsResponseBodyPagingInfoParameterVersionProperties extends $dara.Model {
  /**
   * @remarks
   * The project environment. Valid values:
   * - Prod: production.
   * - Dev: development.
   * 
   * @example
   * Prod
   */
  envType?: string;
  /**
   * @remarks
   * The parameter value.
   * 
   * @example
   * value123
   */
  value?: string;
  static names(): { [key: string]: string } {
    return {
      envType: 'EnvType',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      envType: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListParameterVersionsResponseBodyPagingInfoParameterVersion extends $dara.Model {
  /**
   * @remarks
   * The time when the parameter was created. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1640000000000
   */
  createTime?: number;
  /**
   * @remarks
   * The user who created the parameter.
   * 
   * @example
   * 123456789
   */
  createUser?: string;
  /**
   * @remarks
   * The description.
   * 
   * @example
   * This is a test parameter
   */
  description?: string;
  /**
   * @remarks
   * The parameter ID.
   * 
   * @example
   * 12345
   */
  id?: number;
  /**
   * @remarks
   * The time when the parameter settings of this version were updated. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1640000000000
   */
  modifyTime?: number;
  /**
   * @remarks
   * The user who updated the parameter.
   * 
   * @example
   * 123456789
   */
  modifyUser?: string;
  /**
   * @remarks
   * The parameter name.
   * 
   * @example
   * workspace.para
   */
  name?: string;
  /**
   * @remarks
   * The owner.
   * 
   * @example
   * 123456789
   */
  owner?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * 1000
   */
  projectId?: number;
  /**
   * @remarks
   * The parameter value configurations.
   */
  properties?: ListParameterVersionsResponseBodyPagingInfoParameterVersionProperties[];
  /**
   * @remarks
   * The parameter scope.
   * 
   * @example
   * Project
   */
  scope?: string;
  /**
   * @remarks
   * The parameter type. Valid values:
   * - PlainConstant: plaintext constant.
   * - SecretConstant: ciphertext constant.
   * - Variable: variable.
   * 
   * @example
   * PlainConstant
   */
  type?: string;
  /**
   * @remarks
   * The version number.
   * 
   * @example
   * 1
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      createTime: 'CreateTime',
      createUser: 'CreateUser',
      description: 'Description',
      id: 'Id',
      modifyTime: 'ModifyTime',
      modifyUser: 'ModifyUser',
      name: 'Name',
      owner: 'Owner',
      projectId: 'ProjectId',
      properties: 'Properties',
      scope: 'Scope',
      type: 'Type',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createTime: 'number',
      createUser: 'string',
      description: 'string',
      id: 'number',
      modifyTime: 'number',
      modifyUser: 'string',
      name: 'string',
      owner: 'string',
      projectId: 'number',
      properties: { 'type': 'array', 'itemType': ListParameterVersionsResponseBodyPagingInfoParameterVersionProperties },
      scope: 'string',
      type: 'string',
      version: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.properties)) {
      $dara.Model.validateArray(this.properties);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListParameterVersionsResponseBodyPagingInfo extends $dara.Model {
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries returned per page.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The list of parameter versions. Each item contains the parameter settings of the version. You can obtain the target version number required for a rollback from the `Version` field.
   */
  parameterVersion?: ListParameterVersionsResponseBodyPagingInfoParameterVersion[];
  /**
   * @remarks
   * The total number of versions for the parameter.
   * 
   * @example
   * 10
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      parameterVersion: 'ParameterVersion',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pageNumber: 'number',
      pageSize: 'number',
      parameterVersion: { 'type': 'array', 'itemType': ListParameterVersionsResponseBodyPagingInfoParameterVersion },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.parameterVersion)) {
      $dara.Model.validateArray(this.parameterVersion);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListParameterVersionsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The response data.
   */
  pagingInfo?: ListParameterVersionsResponseBodyPagingInfo;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 6A6CBE87-9F91-1323-B680-E7A7065XXXXX
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      pagingInfo: 'PagingInfo',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      pagingInfo: ListParameterVersionsResponseBodyPagingInfo,
      requestId: 'string',
    };
  }

  validate() {
    if(this.pagingInfo && typeof (this.pagingInfo as any).validate === 'function') {
      (this.pagingInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

