// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeAssetListRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the current page. Pages start from page 1. Default value: 1.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The advanced filter conditions. The value is a JSON string. Supported keys: **assetType** (the asset type, which is the machine_type code. Separate multiple values with commas), **tag** (the tag ID. Separate multiple values with commas), **safeStatus** (healthCheck=baseline/vul=vulnerability/suspicious=alert. Filters risky assets), **region** (the region. Separate multiple values with commas), **clientStatus** (online/offline/pause. Separate multiple values with commas), **groupId** (the group ID. Separate multiple values with commas), **os** (linux/windows. Separate multiple values with commas), **remark** (the public IP, private IP, or instance name for fuzzy match), **status** (the running status of the instance, such as Running), and **importentAssetName** (the importance enumeration constant name: IMPORTANTASSETCODE, GENERALASSETCODE, or TESTASSETCODE).
   * 
   * @example
   * {"assetType":"0","clientStatus":"online"}
   */
  filterConditions?: string;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The number of entries to return on each page. Default value: 10.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The source IP address of the request. You do not need to specify this parameter. The system automatically obtains the value.
   * 
   * @example
   * 1.2.XXX.XXX
   */
  sourceIp?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      filterConditions: 'FilterConditions',
      lang: 'Lang',
      pageSize: 'PageSize',
      sourceIp: 'SourceIp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      filterConditions: 'string',
      lang: 'string',
      pageSize: 'number',
      sourceIp: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

