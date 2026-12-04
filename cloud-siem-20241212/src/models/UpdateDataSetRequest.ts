// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateDataSetRequestIpWhitelistRecognizers extends $dara.Model {
  /**
   * @remarks
   * The automatic recognition status. Valid values:
   * - enabled: enabled
   * - disabled: disabled
   * 
   * @example
   * enabled
   */
  autoRecognizeStatus?: string;
  /**
   * @remarks
   * The type of IP address recognized by the recognizer. Valid values:
   * - sas_vulnerability_scanner_ip: the IP address of the Security Center web vulnerability scanner
   * - waf_back_source_ip: the back-to-origin IP addresses of Web Application Firewall (WAF)
   * - ddos_back_source_ip: the back-to-origin IP addresses of Anti-DDoS
   * - esa_back_source_ip: the back-to-origin node IP addresses of Edge Security Acceleration (ESA)
   * - ecs_public_ip: the public IP addresses of Elastic Computing Service (ECS) servers
   * - slb_public_ip: the public IP addresses of load balancing SLB instances
   * - vpc_eip: the elastic IP address (EIP)
   * - cdn_back_source_ip: the back-to-origin IP addresses of Content Delivery Network (CDN)
   * - ga_back_source_ip: the back-to-origin IP addresses of Global Accelerator (GA)
   * 
   * @example
   * cdn_back_source_ip
   */
  ipWhitelistRecognizerType?: string;
  /**
   * @remarks
   * The recognition scope. Valid values:
   * - current_account: the current account only
   * - rd_accounts: accounts in the resource directory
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

export class UpdateDataSetRequest extends $dara.Model {
  /**
   * @remarks
   * The dataset description.
   * 
   * @example
   * lmftest desc
   */
  dataSetDescription?: string;
  /**
   * @remarks
   * The name of the uploaded dataset file.
   * 
   * @example
   * cloudsiem-dataset/1358117679873357_1743387731614.csv
   */
  dataSetFileName?: string;
  /**
   * @remarks
   * The dataset ID.
   * 
   * This parameter is required.
   * 
   * @example
   * dataset-10iy8mbifnb4gniv****
   */
  dataSetId?: string;
  /**
   * @remarks
   * The dataset name.
   * 
   * @example
   * lmftest
   */
  dataSetName?: string;
  /**
   * @remarks
   * The dataset status. Valid values:
   * - 0: deleted
   * - 1: enabled
   * 
   * @example
   * 1
   */
  dataSetStatus?: number;
  /**
   * @remarks
   * The types of IP addresses recognized by the recognizer.
   */
  ipWhitelistRecognizers?: UpdateDataSetRequestIpWhitelistRecognizers[];
  /**
   * @remarks
   * The language of the response message. Valid values:
   * - **zh** (default): Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The region of the data management center for threat analysis. Select the region of the management center based on the region where your assets are located. Valid values:
   * - cn-hangzhou: Assets are located in the Chinese mainland.
   * - ap-southeast-1: Assets are located outside the Chinese mainland.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ID of the member whose perspective the administrator assumes.
   * 
   * @example
   * 113091674488****
   */
  roleFor?: number;
  static names(): { [key: string]: string } {
    return {
      dataSetDescription: 'DataSetDescription',
      dataSetFileName: 'DataSetFileName',
      dataSetId: 'DataSetId',
      dataSetName: 'DataSetName',
      dataSetStatus: 'DataSetStatus',
      ipWhitelistRecognizers: 'IpWhitelistRecognizers',
      lang: 'Lang',
      regionId: 'RegionId',
      roleFor: 'RoleFor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataSetDescription: 'string',
      dataSetFileName: 'string',
      dataSetId: 'string',
      dataSetName: 'string',
      dataSetStatus: 'number',
      ipWhitelistRecognizers: { 'type': 'array', 'itemType': UpdateDataSetRequestIpWhitelistRecognizers },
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

