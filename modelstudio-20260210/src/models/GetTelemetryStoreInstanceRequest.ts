// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTelemetryStoreInstanceRequest extends $dara.Model {
  /**
   * @remarks
   * The language used to return business error messages. Valid values: `zh-CN` for Chinese and `en-US` for English. Default value: `en-US`.
   * 
   * @example
   * zh-CN
   */
  locale?: string;
  /**
   * @remarks
   * The log storage type to query or initialize. Valid values: `ModelAuditLog` for model audit logs and `ModelInferenceLog` for model inference logs.
   * 
   * This parameter is required.
   * 
   * @example
   * ModelAuditLog
   */
  serviceType?: string;
  /**
   * @remarks
   * The workspace ID, which is used for workspace authentication and call context. Model log storage instances are shared by the current account, service region, and log type, and are not independently created for each workspace.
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
      serviceType: 'serviceType',
      workspaceId: 'workspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      locale: 'string',
      serviceType: 'string',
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

