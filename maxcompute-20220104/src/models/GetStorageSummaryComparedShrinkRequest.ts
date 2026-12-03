// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetStorageSummaryComparedShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The start date.
   * The format is YYYYMMDD.
   * 
   * This parameter is required.
   * 
   * @example
   * 20250601
   */
  beginDate?: string;
  /**
   * @remarks
   * The end date.
   * The format is YYYYMMDD.
   * 
   * This parameter is required.
   * 
   * @example
   * 20250604
   */
  endDate?: string;
  /**
   * @remarks
   * The list of projects.
   */
  projectsShrink?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-beijing
   */
  region?: string;
  /**
   * @remarks
   * The tenant ID. To view the tenant ID, log on to the MaxCompute console and choose **Tenant Management** > **Tenant Properties** in the left-side navigation pane.
   * 
   * @example
   * 483212237127906
   */
  tenantId?: string;
  static names(): { [key: string]: string } {
    return {
      beginDate: 'beginDate',
      endDate: 'endDate',
      projectsShrink: 'projects',
      region: 'region',
      tenantId: 'tenantId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      beginDate: 'string',
      endDate: 'string',
      projectsShrink: 'string',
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

