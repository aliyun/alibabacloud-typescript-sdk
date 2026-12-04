// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAssetSummaryResponseBodyAssetsSummary extends $dara.Model {
  /**
   * @remarks
   * The total number of assets in all regions.
   * Security Center uses independent service centers in the Chinese mainland and outside the Chinese mainland. You can determine the service region you are accessing based on the endpoint. For details about the regions included in different service regions, see [What is Security Center](https://help.aliyun.com/document_detail/42302.html).
   * 
   * @example
   * 2064
   */
  totalAssetAllRegion?: number;
  /**
   * @remarks
   * The total number of cores for assets in all regions.
   * Security Center uses independent service centers in the Chinese mainland and outside the Chinese mainland. You can determine the service region you are accessing based on the endpoint. For details about the regions included in different service regions, see [What is Security Center](https://help.aliyun.com/document_detail/42302.html).
   * 
   * @example
   * 3200
   */
  totalCoreAllRegion?: number;
  /**
   * @remarks
   * The total number of cores for assets in the current region.
   * 
   * Security Center uses independent service centers in the Chinese mainland and outside the Chinese mainland. You can determine the service region you are accessing based on the endpoint. For details about the regions included in different service regions, see [What is Security Center](https://help.aliyun.com/document_detail/42302.html).
   * 
   * @example
   * 1022
   */
  totalCoreNum?: number;
  static names(): { [key: string]: string } {
    return {
      totalAssetAllRegion: 'TotalAssetAllRegion',
      totalCoreAllRegion: 'TotalCoreAllRegion',
      totalCoreNum: 'TotalCoreNum',
    };
  }

  static types(): { [key: string]: any } {
    return {
      totalAssetAllRegion: 'number',
      totalCoreAllRegion: 'number',
      totalCoreNum: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeAssetSummaryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The asset statistics information.
   */
  assetsSummary?: DescribeAssetSummaryResponseBodyAssetsSummary;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 0FA7F1F4-488D-52CA-9BFC-3E47793B49D1
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      assetsSummary: 'AssetsSummary',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      assetsSummary: DescribeAssetSummaryResponseBodyAssetsSummary,
      requestId: 'string',
    };
  }

  validate() {
    if(this.assetsSummary && typeof (this.assetsSummary as any).validate === 'function') {
      (this.assetsSummary as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

