// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InitTelemetryStoreInstanceResponseBodyDataInstanceInfo extends $dara.Model {
  /**
   * @remarks
   * The storage instance ID. In Simple Log Service scenarios, the format is `project/logstore`.
   * 
   * @example
   * example-project/bailian-model-audit-log
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'instanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class InitTelemetryStoreInstanceResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The storage instance information. This parameter can be empty when the instance is not ready.
   */
  instanceInfo?: InitTelemetryStoreInstanceResponseBodyDataInstanceInfo;
  /**
   * @remarks
   * The storage instance status. Valid values: `NotExist` (no instance is found), `NotReady` (the instance is in initialization or is temporarily unqueryable), and `Ready` (the instance is ready). This parameter may be empty when the underlying service is not activated.
   * 
   * @example
   * Ready
   */
  instanceStatus?: string;
  /**
   * @remarks
   * Indicates whether Simple Log Service is activated. If the value is `false`, activate Simple Log Service first. This status does not indicate that the log delivery switch for the workspace is enabled.
   * 
   * @example
   * true
   */
  serviceOpenStatus?: boolean;
  static names(): { [key: string]: string } {
    return {
      instanceInfo: 'instanceInfo',
      instanceStatus: 'instanceStatus',
      serviceOpenStatus: 'serviceOpenStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceInfo: InitTelemetryStoreInstanceResponseBodyDataInstanceInfo,
      instanceStatus: 'string',
      serviceOpenStatus: 'boolean',
    };
  }

  validate() {
    if(this.instanceInfo && typeof (this.instanceInfo as any).validate === 'function') {
      (this.instanceInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class InitTelemetryStoreInstanceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business error code. This parameter is usually empty or not returned when the request is successful.
   * 
   * @example
   * Telemetry.InvalidParams
   */
  code?: string;
  /**
   * @remarks
   * The underlying Simple Log Service and observability storage instance status.
   */
  data?: InitTelemetryStoreInstanceResponseBodyData;
  /**
   * @remarks
   * The business error message. This parameter is usually empty or not returned when the request is successful. The specific language is affected by `locale`.
   * 
   * @example
   * Invalid request parameters
   */
  errorMessage?: string;
  /**
   * @remarks
   * The request ID, which is used to locate and troubleshoot issues.
   * 
   * @example
   * 01A1F397-6D12-12CF-9575-FF4383C5EA11
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request is processed successfully. `true` indicates success. `false` indicates failure.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      errorMessage: 'errorMessage',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: InitTelemetryStoreInstanceResponseBodyData,
      errorMessage: 'string',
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

