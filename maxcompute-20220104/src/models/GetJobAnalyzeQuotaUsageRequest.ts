// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetJobAnalyzeQuotaUsageRequest extends $dara.Model {
  /**
   * @remarks
   * This parameter is required.
   */
  instanceId?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  project?: string;
  region?: string;
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'instanceId',
      project: 'project',
      region: 'region',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      project: 'string',
      region: 'string',
      tenantId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

