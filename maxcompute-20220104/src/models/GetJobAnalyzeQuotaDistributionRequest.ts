// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetJobAnalyzeQuotaDistributionRequest extends $dara.Model {
  instanceId?: string;
  project?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  quotaNickname?: string;
  region?: string;
  tenantId?: string;
  /**
   * @remarks
   * This parameter is required.
   */
  timestamp?: number;
  static names(): { [key: string]: string } {
    return {
      instanceId: 'instanceId',
      project: 'project',
      quotaNickname: 'quotaNickname',
      region: 'region',
      tenantId: 'tenantId',
      timestamp: 'timestamp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceId: 'string',
      project: 'string',
      quotaNickname: 'string',
      region: 'string',
      tenantId: 'string',
      timestamp: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

