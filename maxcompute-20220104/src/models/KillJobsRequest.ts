// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class KillJobsRequest extends $dara.Model {
  /**
   * @remarks
   * The JSON array where each item contains an instanceId and a projectName. The instanceId is the instance ID returned by ListJobInfos, and the projectName is the name of the project to which the instance belongs.
   * 
   * @example
   * [
   *   {
   *     "instanceId": "20250108103000456ab1c2d3e4f",
   *     "projectName": "example_project"
   *   }
   * ]
   */
  body?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  region?: string;
  /**
   * @remarks
   * The tenant ID.
   * 
   * @example
   * 478403690625249
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      body: 'body',
      region: 'region',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      body: 'string',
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

