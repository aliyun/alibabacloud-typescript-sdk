// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisableTelemetryRequest extends $dara.Model {
  /**
   * @remarks
   * The language used to return business error messages. `zh-CN`: Chinese. `en-US`: English. Default value: `en-US`.
   * 
   * @example
   * zh-CN
   */
  locale?: string;
  /**
   * @remarks
   * The resource ID. Currently, only `all` is supported, which indicates all models in the target workspace.
   * 
   * This parameter is required.
   * 
   * @example
   * all
   */
  resourceId?: string;
  /**
   * @remarks
   * The resource type. Currently, only `model` is supported, which indicates a model.
   * 
   * This parameter is required.
   * 
   * @example
   * model
   */
  resourceType?: string;
  /**
   * @remarks
   * The telemetry type to disable. `AuditLog`: model audit logs. `InferenceLog`: model inference logs. You must disable inference logs before disabling audit logs.
   * 
   * This parameter is required.
   * 
   * @example
   * InferenceLog
   */
  telemetryType?: string;
  /**
   * @remarks
   * The ID of the workspace for which to disable model log telemetry.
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

