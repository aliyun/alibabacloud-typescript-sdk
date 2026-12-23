// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableTelemetryRequest extends $dara.Model {
  /**
   * @remarks
   * The language of the returned business error messages. Valid values: `zh-CN` (Chinese) and `en-US` (English). Default value: `en-US`.
   * 
   * @example
   * zh-CN
   */
  locale?: string;
  /**
   * @remarks
   * The resource ID. Only `all` is supported, which indicates all models in the target workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * all
   */
  resourceId?: string;
  /**
   * @remarks
   * The resource type. Only `model` is supported, which indicates a model.
   * 
   * This parameter is required.
   * 
   * @example
   * model
   */
  resourceType?: string;
  /**
   * @remarks
   * The telemetry type. Valid values: `AuditLog` for model audit logs, and `InferenceLog` for model inference logs. You must enable audit logs before enabling inference logs.
   * 
   * This parameter is required.
   * 
   * @example
   * AuditLog
   */
  telemetryType?: string;
  /**
   * @remarks
   * The ID of the workspace for which you want to enable model log telemetry.
   * 
   * This parameter is required.
   * 
   * @example
   * ws-xxxxxxxxxxxxxxxx
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      locale: 'locale',
      resourceId: 'resourceId',
      resourceType: 'resourceType',
      telemetryType: 'telemetryType',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      locale: 'string',
      resourceId: 'string',
      resourceType: 'string',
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

