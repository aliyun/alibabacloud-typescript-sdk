// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeNisInspectionReportCheckItemsResponseBodyCheckItemListCheckResultList extends $dara.Model {
  /**
   * @remarks
   * The number of risks at the corresponding level in the inspection report.
   * 
   * @example
   * 0
   */
  count?: number;
  /**
   * @remarks
   * The risk level. Valid values:
   * - **HighRisk**: High risk.
   * - **MediumRisk**: Medium risk.
   * - **LowRisk**: Low risk.
   * - **NoRisk**: No risk.
   * 
   * @example
   * LowRisk
   */
  riskLevel?: string;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      riskLevel: 'RiskLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
      riskLevel: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNisInspectionReportCheckItemsResponseBodyCheckItemListRecommendationList extends $dara.Model {
  /**
   * @remarks
   * The description of the abnormal item.
   * 
   * @example
   * Multiple cross-zone resources share a single NAT gateway
   */
  abnormality?: string;
  /**
   * @remarks
   * The metadata of the resources corresponding to the abnormal item.
   * 
   * @example
   * {"Columns":[{"ColumnType":"id","ColumnTitle":"Resource ID","ColumnValue":"ResourceId"},{"ColumnType":"az","ColumnTitle":"NAT deployment zone","ColumnValue":"NatAZ"},{"ColumnType":"array.az","ColumnTitle":"Resource deployment zone","ColumnValue":"ForwardsAZs"},{"ColumnType":"region","ColumnTitle":"Region","ColumnValue":"RegionNo"}]}
   */
  metadata?: string;
  /**
   * @remarks
   * The cause of the abnormality.
   * 
   * @example
   * Multiple cross-zone resources share a single NAT gateway
   */
  reason?: string;
  /**
   * @remarks
   * The code of the cause.
   * 
   * @example
   * vbr_bgp_status_fail_reason
   */
  reasonCode?: string;
  /**
   * @remarks
   * The code of the recommendation.
   * 
   * @example
   * nat_snat_cross_az_warn
   */
  recommendationCode?: string;
  /**
   * @remarks
   * The risk level. Valid values:
   * - **HighRisk**: High risk.
   * - **MediumRisk**: Medium risk.
   * - **LowRisk**: Low risk.
   * - **NoRisk**: No risk.
   * 
   * @example
   * LowRisk
   */
  riskLevel?: string;
  /**
   * @remarks
   * The optimization suggestions.
   * 
   * @example
   * Deploy a NAT gateway in each zone where your resources reside and configure your SNAT and DNAT rules to ensure that resources use the NAT gateway in the same zone. This ensures that resources in other zones can maintain network communication even if a zone fails
   */
  suggestion?: string;
  /**
   * @remarks
   * The code of the suggestion.
   * 
   * @example
   * vbr_bgp_status_fail_suggestion
   */
  suggestionCode?: string;
  static names(): { [key: string]: string } {
    return {
      abnormality: 'Abnormality',
      metadata: 'Metadata',
      reason: 'Reason',
      reasonCode: 'ReasonCode',
      recommendationCode: 'RecommendationCode',
      riskLevel: 'RiskLevel',
      suggestion: 'Suggestion',
      suggestionCode: 'SuggestionCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      abnormality: 'string',
      metadata: 'string',
      reason: 'string',
      reasonCode: 'string',
      recommendationCode: 'string',
      riskLevel: 'string',
      suggestion: 'string',
      suggestionCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNisInspectionReportCheckItemsResponseBodyCheckItemList extends $dara.Model {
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
   * The code of the check item.
   * 
   * @example
   * item_nat_water_level_check
   */
  checkItemCode?: string;
  /**
   * @remarks
   * The name of the check item.
   * 
   * @example
   * NAT gateway high-availability deployment check
   */
  checkItemName?: string;
  /**
   * @remarks
   * The list of check results grouped by risk level.
   */
  checkResultList?: DescribeNisInspectionReportCheckItemsResponseBodyCheckItemListCheckResultList[];
  /**
   * @remarks
   * The description of the check item.
   * 
   * @example
   * None
   */
  description?: string;
  /**
   * @remarks
   * The description code of the check item.
   * 
   * @example
   * item_ep_high_availability_check_description
   */
  descriptionCode?: string;
  /**
   * @remarks
   * The list of recommendations for abnormal items.
   */
  recommendationList?: DescribeNisInspectionReportCheckItemsResponseBodyCheckItemListRecommendationList[];
  /**
   * @remarks
   * The resource type associated with the check item.
   * 
   * @example
   * NAT
   */
  resourceType?: string;
  static names(): { [key: string]: string } {
    return {
      categoryCode: 'CategoryCode',
      checkItemCode: 'CheckItemCode',
      checkItemName: 'CheckItemName',
      checkResultList: 'CheckResultList',
      description: 'Description',
      descriptionCode: 'DescriptionCode',
      recommendationList: 'RecommendationList',
      resourceType: 'ResourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      categoryCode: 'string',
      checkItemCode: 'string',
      checkItemName: 'string',
      checkResultList: { 'type': 'array', 'itemType': DescribeNisInspectionReportCheckItemsResponseBodyCheckItemListCheckResultList },
      description: 'string',
      descriptionCode: 'string',
      recommendationList: { 'type': 'array', 'itemType': DescribeNisInspectionReportCheckItemsResponseBodyCheckItemListRecommendationList },
      resourceType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.checkResultList)) {
      $dara.Model.validateArray(this.checkResultList);
    }
    if(Array.isArray(this.recommendationList)) {
      $dara.Model.validateArray(this.recommendationList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeNisInspectionReportCheckItemsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of check items in the inspection report.
   */
  checkItemList?: DescribeNisInspectionReportCheckItemsResponseBodyCheckItemList[];
  /**
   * @remarks
   * The ID of the inspection report.
   * 
   * @example
   * nir-ffd1af****196d0
   */
  inspectionReportId?: string;
  /**
   * @remarks
   * The page size. Valid values: 1 to 100. Default value: 20.
   * 
   * @example
   * 20
   */
  maxResults?: number;
  /**
   * @remarks
   * The token for the next query. If NextToken is empty, no subsequent queries are available. If NextToken is returned, the value is the token used to start the next query.
   * 
   * @example
   * hKrS+MVXkuOgztXnvdml194Cz/lMNdmr+DEh0th6dVlNEo/F148UPCh2itDku7Qj
   */
  nextToken?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * D5E98683-355B-5867-8D3D-A24755F6895B
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of returned entries.
   * 
   * @example
   * 11
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      checkItemList: 'CheckItemList',
      inspectionReportId: 'InspectionReportId',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkItemList: { 'type': 'array', 'itemType': DescribeNisInspectionReportCheckItemsResponseBodyCheckItemList },
      inspectionReportId: 'string',
      maxResults: 'number',
      nextToken: 'string',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.checkItemList)) {
      $dara.Model.validateArray(this.checkItemList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

