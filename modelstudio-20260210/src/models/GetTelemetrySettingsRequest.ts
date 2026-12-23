// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTelemetrySettingsRequest extends $dara.Model {
  /**
   * @remarks
   * The language used for returning business error messages. Valid values:
   * - `zh-CN`: Chinese.
   * - `en-US`: English.
   * Default value: `en-US`.
   * 
   * @example
   * zh-CN
   */
  locale?: string;
  /**
   * @remarks
   * The array of resource IDs to query. Currently, only the JSON array `["all"]` is supported. The array length is fixed to 1, which indicates all models. Pass the value as an array without wrapping it in extra JSON string quotes.
   * 
   * This parameter is required.
   * 
   * @example
   * ["all"]
   */
  resourceIds?: string[];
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
   * The observability type to query. Valid values:
   * - `AuditLog`: model audit logs.
   * - `InferenceLog`: model inference logs.
   * 
   * This parameter is required.
   * 
   * @example
   * AuditLog
   */
  telemetryType?: string;
  /**
   * @remarks
   * The workspace ID used for authentication and determining the query scope. A sub-workspace queries only its own configurations. A main workspace may query configurations of multiple workspaces under the account. Refer to the workspaceId in the returned records.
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
      resourceIds: 'resourceIds',
      resourceType: 'resourceType',
      telemetryType: 'telemetryType',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      locale: 'string',
      resourceIds: { 'type': 'array', 'itemType': 'string' },
      resourceType: 'string',
      telemetryType: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.resourceIds)) {
      $dara.Model.validateArray(this.resourceIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

