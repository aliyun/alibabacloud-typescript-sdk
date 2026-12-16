// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetVendorModulesPermissionRequest extends $dara.Model {
  /**
   * @remarks
   * The cloud vendor identifier. Required. The value is validated against the vendor enumeration in a case-insensitive manner. If the value is invalid, -101 (InvalidParameter) is returned. Valid values:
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
   * - **RDS_CUSTOM**: RDS Custom
   * - **google**: Google Cloud
   * - **StateCloud**: China Telecom Cloud
   * - **BaiduCloud**: Baidu AI Cloud
   * - **UCloud**: UCloud
   * - **KingsoftCloud**: Kingsoft Cloud
   * - **OracleCloud**: Oracle Cloud
   * - **ALIYUN_ENS**: Alibaba Cloud ENS
   * - **Dify**: Dify
   * - **Bailian**: Model Studio
   * - **PAIAgent**: PAIAgent
   * - **VolcanoCloud**: VolcanoCloud
   * - **OpenClaw**: OpenClaw
   * - **AgentRun**: AgentRun
   * Only vendors configured in the server-side permission configuration (for multi-cloud authorization scenarios) return permission data. For other valid values, Data is empty.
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

