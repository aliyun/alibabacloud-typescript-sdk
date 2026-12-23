// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTelemetrySettingsResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The resource ID of the observability configuration. The current value is `all`, which indicates all models.
   * 
   * @example
   * all
   */
  resourceId?: string;
  /**
   * @remarks
   * The resource type of the observability configuration. The value is `model` for model scenarios.
   * 
   * @example
   * model
   */
  resourceType?: string;
  /**
   * @remarks
   * The status of the observability configuration. The value is in lowercase. Valid values:
   * - `enable`: enabled.
   * - `disable`: disabled.
   * 
   * @example
   * enable
   */
  telemetryStatus?: string;
  /**
   * @remarks
   * The type of the observability configuration. Valid values:
   * - `AuditLog`: model audit logs.
   * - `InferenceLog`: model inference logs.
   * 
   * @example
   * AuditLog
   */
  telemetryType?: string;
  /**
   * @remarks
   * The ID of the workspace to which the observability configuration belongs.
   * 
   * @example
   * ws-xxxxxxxxxxxxxxxx
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      resourceId: 'resourceId',
      resourceType: 'resourceType',
      telemetryStatus: 'telemetryStatus',
      telemetryType: 'telemetryType',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      resourceId: 'string',
      resourceType: 'string',
      telemetryStatus: 'string',
      telemetryType: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetTelemetrySettingsResponseBody extends $dara.Model {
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
   * The array of observability configuration records that meet the conditions. An empty array is returned if no matching configuration is found. Records with a disabled status are not automatically appended.
   */
  data?: GetTelemetrySettingsResponseBodyData[];
  /**
   * @remarks
   * The business error message. This parameter is usually empty or not returned when the request is successful. The language is determined by the locale parameter.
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
   * Indicates whether the request is successful. Valid values:
   * - `true`: The request is successful.
   * - `false`: The request fails.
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
      data: { 'type': 'array', 'itemType': GetTelemetrySettingsResponseBodyData },
      errorMessage: 'string',
      requestId: 'string',
      success: 'boolean',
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

