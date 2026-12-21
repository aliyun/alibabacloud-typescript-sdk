// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetVendorModulesPermissionRequest extends $dara.Model {
  /**
   * @remarks
   * The cloud provider identifier. Required. The value is validated against the provider enumeration in a case-insensitive manner. If the value is invalid, the error code -101 (InvalidParameter) is returned. Valid values:
   * - **ALIYUN**: Alibaba Cloud
   * - **OUT**: Off-cloud
   * - **IDC**: IDC
   * - **Tencent**: Tencent Cloud
   * - **HUAWEICLOUD**: Huawei Cloud
   * - **Azure**: Microsoft Azure
   * - **IMPORT**: Import
   * - **AWS**: AWS
   * - **TRIPARTITE**: Third-party
   * - **SAE**: SAE
   * - **PAI**: PAI
   * - **FLINK**: FLINK
   * - **CHAITIN**: Chaitin Technology
   * - **FORTINET**: Fortinet
   * - **THREATBOOK**: ThreatBook
   * - **APACHE**: APACHE
   * - **AWS_S3**: AWS_S3
   * - **SALESFORCE**: SALESFORCE
   * - **LARK**: LARK
   * - **AKAMAI**: AKAMAI
   * - **SERVICENOW**: SERVICENOW
   * - **ATLASSIAN**: ATLASSIAN
   * - **AZURE_BLOB**: AZURE_BLOB
   * - **WIZ**: Wiz
   * - **CROWDSTRIKE**: CROWDSTRIKE
   * - **OPENCTI**: OPENCTI
   * - **ECD**: WUYING Workspace
   * - **WUYING_WORKSTATION_JVS_CLAW**: WUYING Workstation
   * - **BM_LINGJUN**: Lingjun
   * - **SASE_EDR**: SASE_EDR
   * - **ACS**: ACS
   * - **VOLCENGINE**: Volcengine
   * - **RDS_CUSTOM**: Semi-managed RDS
   * - **google**: Google Cloud
   * - **StateCloud**: e-Surfing Cloud
   * - **BaiduCloud**: Baidu AI Cloud
   * - **UCloud**: UCloud
   * - **KingsoftCloud**: Kingsoft Cloud
   * - **OracleCloud**: Oracle Cloud
   * - **ALIYUN_ENS**: Alibaba Cloud ENS
   * - **Dify**: Dify
   * - **Bailian**: Bailian
   * - **PAIAgent**: PAIAgent
   * - **VolcanoCloud**: VolcanoCloud
   * - **OpenClaw**: OpenClaw
   * - **AgentRun**: AgentRun
   * Permission data is returned only for providers configured in the server-side permission configuration for multi-cloud authorization scenarios. For other valid values, the Data parameter is empty.
   * 
   * This parameter is required.
   * 
   * @example
   * google
   */
  vendor?: string;
  static names(): { [key: string]: string } {
    return {
      vendor: 'Vendor',
    };
  }

  static types(): { [key: string]: any } {
    return {
      vendor: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

