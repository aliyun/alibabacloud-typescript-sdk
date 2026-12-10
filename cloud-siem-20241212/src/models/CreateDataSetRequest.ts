// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDataSetRequestIpWhitelistRecognizers extends $dara.Model {
  /**
   * @remarks
   * The status of automatic recognition. Valid values:
   * - enabled: Enabled.
   * - disabled: Disabled.
   * 
   * @example
   * enabled
   */
  autoRecognizeStatus?: string;
  /**
   * @remarks
   * The type of IP address recognized by the recognizer. Valid values:
   * - sas_vulnerability_scanner_ip: the IP addresses of the Security Center vulnerability web scanner.
   * - waf_back_source_ip: the back-to-origin IP addresses of Web Application Firewall (WAF).
   * - ddos_back_source_ip: the back-to-origin IP addresses of Anti-DDoS.
   * - esa_back_source_ip: the back-to-origin IP addresses of Edge Secure Acceleration (ESA) nodes.
   * - ecs_public_ip: the public IP addresses of Elastic Compute Service (ECS) instances.
   * - slb_public_ip: the public IP addresses of load balancing SLB instances.
   * - vpc_eip: the elastic IP addresses (EIPs).
   * - cdn_back_source_ip: the back-to-origin IP addresses of Alibaba Cloud Content Delivery Network (CDN).
   * - ga_back_source_ip: the back-to-origin IP addresses of Global Accelerator (GA).
   * 
   * @example
   * waf_back_source_ip
   */
  ipWhitelistRecognizerType?: string;
  /**
   * @remarks
   * The scope of recognition. Valid values:
   * - current_account: Only the current account.
   * - rd_accounts: Accounts in the resource directory.
   * 
   * @example
   * current_account
   */
  recognizeScope?: string;
  static names(): { [key: string]: string } {
    return {
      autoRecognizeStatus: 'AutoRecognizeStatus',
      ipWhitelistRecognizerType: 'IpWhitelistRecognizerType',
      recognizeScope: 'RecognizeScope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoRecognizeStatus: 'string',
      ipWhitelistRecognizerType: 'string',
      recognizeScope: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateDataSetRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the dataset.
   * 
   * @example
   * lmftest contains ip list
   */
  dataSetDescription?: string;
  /**
   * @remarks
   * The name of the unique key for the dataset.
   * 
   * This parameter is required.
   * 
   * @example
   * ip
   */
  dataSetFieldKeyName?: string;
  /**
   * @remarks
   * The JSON string array used to create an empty dataset. The array can contain up to 10 unique fields and must include DataSetFieldKeyName. This parameter is required if no file is uploaded.
   * 
   * @example
   * ["key","value"]
   */
  dataSetFieldNames?: string;
  /**
   * @remarks
   * The name of the uploaded dataset file.
   * 
   * @example
   * cloudsiem-dataset/1358117679873357_17433*****.csv
   */
  dataSetFileName?: string;
  /**
   * @remarks
   * The name of the dataset.
   * 
   * This parameter is required.
   * 
   * @example
   * lmftest
   */
  dataSetName?: string;
  /**
   * @remarks
   * The status of the dataset. Valid values:
   * - 0: Deleted.
   * - 1: Enabled.
   * 
   * @example
   * 1
   */
  dataSetStatus?: number;
  /**
   * @remarks
   * The type of the dataset. Valid values:
   * - custom: Custom.
   * - preset: Preset.
   * 
   * @example
   * custom
   */
  dataSetType?: string;
  /**
   * @remarks
   * The list of recognizers.
   */
  ipWhitelistRecognizers?: CreateDataSetRequestIpWhitelistRecognizers[];
  /**
   * @remarks
   * The language of the response message. Valid values:
   * - **zh** (default): Chinese.
   * - **en**: English.
   * Note: This parameter is actually required. If it is omitted, the API returns a 400 error: "The specified Lang can not be empty."
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The region where the data management center of Threat Analysis is located. Select the region of the management center based on the region where your assets are located. Valid values:
   * - cn-hangzhou: Assets are located in the Chinese mainland.
   * - ap-southeast-1: Assets are located outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the user whose perspective the administrator switches to.
   * 
   * @example
   * 113091674488****
   */
  roleFor?: number;
  static names(): { [key: string]: string } {
    return {
      dataSetDescription: 'DataSetDescription',
      dataSetFieldKeyName: 'DataSetFieldKeyName',
      dataSetFieldNames: 'DataSetFieldNames',
      dataSetFileName: 'DataSetFileName',
      dataSetName: 'DataSetName',
      dataSetStatus: 'DataSetStatus',
      dataSetType: 'DataSetType',
      ipWhitelistRecognizers: 'IpWhitelistRecognizers',
      lang: 'Lang',
      regionId: 'RegionId',
      roleFor: 'RoleFor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSetDescription: 'string',
      dataSetFieldKeyName: 'string',
      dataSetFieldNames: 'string',
      dataSetFileName: 'string',
      dataSetName: 'string',
      dataSetStatus: 'number',
      dataSetType: 'string',
      ipWhitelistRecognizers: { 'type': 'array', 'itemType': CreateDataSetRequestIpWhitelistRecognizers },
      lang: 'string',
      regionId: 'string',
      roleFor: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.ipWhitelistRecognizers)) {
      $dara.Model.validateArray(this.ipWhitelistRecognizers);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

