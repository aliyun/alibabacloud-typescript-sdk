// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ApplyTempStorageLeaseResponseBodyDataParam extends $dara.Model {
  /**
   * @remarks
   * The key-value pairs to be included in the HTTP header. Both keys and values are strings.
   * 
   * @example
   * Content-Type: application/json
   */
  headers?: any;
  /**
   * @remarks
   * The HTTP method. Valid values:
   * - PUT
   * - POST
   * 
   * @example
   * PUT
   */
  method?: string;
  /**
   * @remarks
   * The authorized URL for uploading the file.
   * 
   * @example
   * https://bailian-datahub-data-origin-prod.oss-cn-hangzhou.aliyuncs.com/1005426495169178/10024405/68abd1dea7b6404d8f7d7b9f7fbd332d.1716698936847.pdf?Expires=1716699536&OSSAccessKeyId=TestID&Signature=HfwPUZo4pR6DatSDym0zFKVh9Wg%3D
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      headers: 'Headers',
      method: 'Method',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      headers: 'any',
      method: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ApplyTempStorageLeaseResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The HTTP parameters used to upload the file.
   */
  param?: ApplyTempStorageLeaseResponseBodyDataParam;
  /**
   * @remarks
   * The unique ID of the lease. This parameter is required when you retrieve the uploaded file in the application.
   * 
   * @example
   * 1e6a159107384782be5e45ac4759b247.1719325231035
   */
  tempStorageLeaseId?: string;
  static names(): { [key: string]: string } {
    return {
      param: 'Param',
      tempStorageLeaseId: 'TempStorageLeaseId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      param: ApplyTempStorageLeaseResponseBodyDataParam,
      tempStorageLeaseId: 'string',
    };
  }

  validate() {
    if(this.param && typeof (this.param as any).validate === 'function') {
      (this.param as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ApplyTempStorageLeaseResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error status code.
   * 
   * @example
   * DataCenter.FileTooLarge
   */
  code?: string;
  /**
   * @remarks
   * The business data field.
   */
  data?: ApplyTempStorageLeaseResponseBodyData;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * User not authorized to operate on the specified resource
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 778C0B3B-xxxx-5FC1-A947-36EDD13606AB
   */
  requestId?: string;
  /**
   * @remarks
   * The status code returned by the API operation.
   * 
   * @example
   * 200
   */
  status?: string;
  /**
   * @remarks
   * Indicates whether the API operation is successful.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      status: 'Status',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: ApplyTempStorageLeaseResponseBodyData,
      message: 'string',
      requestId: 'string',
      status: 'string',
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

