// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListResourcePackageResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The commodity code of the instance.
   * 
   * @example
   * odps_storage_dp_cn
   */
  commodityCode?: string;
  /**
   * @remarks
   * The time when the instance was created or took effect. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1793520000000
   */
  createTime?: number;
  /**
   * @remarks
   * The time when the instance expires. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1796112000000
   */
  expireDate?: number;
  /**
   * @remarks
   * The ID of the commodity instance.
   * 
   * @example
   * example_instance_001
   */
  instanceId?: string;
  /**
   * @remarks
   * The status of the commodity instance. A value of NORMAL indicates that the instance is normal.
   * 
   * @example
   * NORMAL
   */
  instanceStatus?: string;
  /**
   * @remarks
   * The region ID of the resource plan. This field may be omitted in the current API operation.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The specification code of the commodity to which the instance belongs.
   * 
   * @example
   * OdpsPlusStandardPackage
   */
  specCode?: string;
  static names(): { [key: string]: string } {
    return {
      commodityCode: 'commodityCode',
      createTime: 'createTime',
      expireDate: 'expireDate',
      instanceId: 'instanceId',
      instanceStatus: 'instanceStatus',
      regionId: 'regionId',
      specCode: 'specCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commodityCode: 'string',
      createTime: 'number',
      expireDate: 'number',
      instanceId: 'string',
      instanceStatus: 'string',
      regionId: 'string',
      specCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListResourcePackageResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of resource plans that belong to the current account.
   */
  data?: ListResourcePackageResponseBodyData[];
  /**
   * @remarks
   * The error code returned when the call fails.
   * 
   * @example
   * INTERNAL_SERVER_ERROR
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message returned when the call fails.
   * 
   * @example
   * Internal Server Error
   */
  errorMsg?: string;
  /**
   * @remarks
   * The HTTP status code of the error response.
   * 
   * @example
   * 500
   */
  httpCode?: number;
  /**
   * @remarks
   * The ID of the request. You can use the request ID to query request logs and troubleshoot issues.
   * 
   * @example
   * A9E5C7F4-42AC-4FFA-9019-B6B2B57983EF
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      data: 'data',
      errorCode: 'errorCode',
      errorMsg: 'errorMsg',
      httpCode: 'httpCode',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: { 'type': 'array', 'itemType': ListResourcePackageResponseBodyData },
      errorCode: 'string',
      errorMsg: 'string',
      httpCode: 'number',
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

