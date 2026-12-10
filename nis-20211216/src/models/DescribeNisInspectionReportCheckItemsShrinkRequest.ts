// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNisInspectionReportCheckItemsShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The category of the check item.
   * 
   * @example
   * stability
   */
  categoryCode?: string;
  /**
   * @remarks
   * The ID of the inspection report.
   * 
   * This parameter is required.
   * 
   * @example
   * nir-ffd1af****196d0
   */
  inspectionReportId?: string;
  /**
   * @remarks
   * The language. Valid values: zh-CN and en-US.
   * 
   * @example
   * zh-CN
   */
  language?: string;
  /**
   * @remarks
   * The maximum number of entries per page for a paged query. Maximum value: 100. Default value: 20.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The query token. The value is the NextToken parameter value returned by the previous API call.
   * 
   * @example
   * hKrS+MVXkuOgztXnvdml16/uO3mvCyHxSjzdhx9VRUC+8umDTIV2Wg9TTOUrR7ve
   */
  nextToken?: string;
  /**
   * @remarks
   * The resource type.
   */
  resourceTypeShrink?: string;
  /**
   * @remarks
   * The risk levels.
   */
  riskLevelShrink?: string;
  static names(): { [key: string]: string } {
    return {
      categoryCode: 'CategoryCode',
      inspectionReportId: 'InspectionReportId',
      language: 'Language',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      resourceTypeShrink: 'ResourceType',
      riskLevelShrink: 'RiskLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categoryCode: 'string',
      inspectionReportId: 'string',
      language: 'string',
      maxResults: 'number',
      nextToken: 'string',
      resourceTypeShrink: 'string',
      riskLevelShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

