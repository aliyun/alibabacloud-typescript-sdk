// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SddpListDashboardBucketsResponseBodyItemsModelTags extends $dara.Model {
  /**
   * @example
   * 101
   */
  id?: number;
  /**
   * @example
   * 敏感数据
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SddpListDashboardBucketsResponseBodyItems extends $dara.Model {
  /**
   * @example
   * 22,0,8,0,0,0,0,0,0,0,0
   */
  countDetails?: string;
  /**
   * @example
   * example-archive
   */
  id?: string;
  /**
   * @example
   * 1797552000000
   */
  lastFinishTime?: number;
  modelTags?: SddpListDashboardBucketsResponseBodyItemsModelTags[];
  /**
   * @example
   * example-archive
   */
  name?: string;
  /**
   * @example
   * OSS
   */
  productCode?: string;
  /**
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @example
   * 华东1（杭州）
   */
  regionName?: string;
  /**
   * @example
   * 3
   */
  riskLevelId?: number;
  /**
   * @example
   * 8
   */
  sensitiveCount?: number;
  /**
   * @example
   * 99
   */
  templateId?: number;
  /**
   * @example
   * 30
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      countDetails: 'CountDetails',
      id: 'Id',
      lastFinishTime: 'LastFinishTime',
      modelTags: 'ModelTags',
      name: 'Name',
      productCode: 'ProductCode',
      regionId: 'RegionId',
      regionName: 'RegionName',
      riskLevelId: 'RiskLevelId',
      sensitiveCount: 'SensitiveCount',
      templateId: 'TemplateId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      countDetails: 'string',
      id: 'string',
      lastFinishTime: 'number',
      modelTags: { 'type': 'array', 'itemType': SddpListDashboardBucketsResponseBodyItemsModelTags },
      name: 'string',
      productCode: 'string',
      regionId: 'string',
      regionName: 'string',
      riskLevelId: 'number',
      sensitiveCount: 'number',
      templateId: 'number',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.modelTags)) {
      $dara.Model.validateArray(this.modelTags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class SddpListDashboardBucketsResponseBody extends $dara.Model {
  /**
   * @example
   * 1
   */
  currentPage?: number;
  items?: SddpListDashboardBucketsResponseBodyItems[];
  /**
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @example
   * 7C1D2A98-8B6C-4213-9139-861EDF84EE39
   */
  requestId?: string;
  /**
   * @example
   * 12
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      items: 'Items',
      pageSize: 'PageSize',
      requestId: 'RequestId',
      totalCount: 'TotalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      items: { 'type': 'array', 'itemType': SddpListDashboardBucketsResponseBodyItems },
      pageSize: 'number',
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

