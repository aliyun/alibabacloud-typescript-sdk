// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetFuxiSensorRequest extends $dara.Model {
  /**
   * @remarks
   * The legacy authentication parameter. You do not need to provide an AccessKey ID in this field for the current operation.
   * 
   * @example
   * accessId
   */
  accessId?: string;
  /**
   * @remarks
   * The legacy authentication parameter. You do not need to provide an AccessKey secret in this field for the current operation.
   * 
   * @example
   * accessKey
   */
  accessKey?: string;
  /**
   * @remarks
   * The legacy authentication parameter. This parameter can be omitted because the current operation uses the request identity to access the job instance.
   * 
   * @example
   * BEARER_TOKEN
   */
  authType?: string;
  /**
   * @remarks
   * The query parameters. The value must include the log ID logId, the start time from, and the end time to. Time values are integer strings, and from must not be greater than to.
   * 
   * @example
   * {}
   */
  extendParams?: { [key: string]: string };
  /**
   * @remarks
   * The MaxCompute service registration endpoint.
   * 
   * @example
   * https://service.cn-hangzhou.maxcompute.aliyun.com/api
   */
  h?: string;
  /**
   * @remarks
   * The instance ID is obtained from the path parameter instance. This query parameter can be omitted.
   * 
   * @example
   * 20261204000000000example
   */
  instanceId?: string;
  /**
   * @remarks
   * The project name is obtained from the path parameter project. This query parameter can be omitted.
   * 
   * @example
   * example_project
   */
  projectName?: string;
  /**
   * @remarks
   * The list of subkeys used by the selected LogView data items. If omitted, the value is an empty list.
   * 
   * @example
   * []
   */
  subkeys?: string[];
  /**
   * @remarks
   * The legacy authentication parameter. You do not need to provide a token in this field for the current operation.
   * 
   * @example
   * token
   */
  token?: string;
  /**
   * @remarks
   * The legacy account identifier. This parameter can be omitted because the current operation uses the request identity.
   * 
   * @example
   * yunKp
   */
  yunKp?: string;
  static names(): { [key: string]: string } {
    return {
      accessId: 'accessId',
      accessKey: 'accessKey',
      authType: 'authType',
      extendParams: 'extendParams',
      h: 'h',
      instanceId: 'instanceId',
      projectName: 'projectName',
      subkeys: 'subkeys',
      token: 'token',
      yunKp: 'yunKp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessId: 'string',
      accessKey: 'string',
      authType: 'string',
      extendParams: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      h: 'string',
      instanceId: 'string',
      projectName: 'string',
      subkeys: { 'type': 'array', 'itemType': 'string' },
      token: 'string',
      yunKp: 'string',
    };
  }

  validate() {
    if(this.extendParams) {
      $dara.Model.validateMap(this.extendParams);
    }
    if(Array.isArray(this.subkeys)) {
      $dara.Model.validateArray(this.subkeys);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

