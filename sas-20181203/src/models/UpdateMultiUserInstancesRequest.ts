// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateMultiUserInstancesRequestMemberInstancesVersionSummary extends $dara.Model {
  /**
   * @remarks
   * The number of authorized cores allocated to the member.
   * 
   * @example
   * 6
   */
  coreCount?: number;
  /**
   * @remarks
   * The number of authorized instances allocated to the member.
   * 
   * @example
   * 3
   */
  ecsCount?: number;
  /**
   * @remarks
   * The Security Center edition of the member accounts. Valid values:  
   * - **1**: Free Edition 
   * - **3**: Enterprise Edition
   * - **5**: Premium Edition
   * - **6**: Anti-virus Edition    
   * - **7**: Ultimate Edition   
   * - **8**: Multiple editions   
   * - **10**: Value-added services only
   * 
   * @example
   * 5
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      coreCount: 'CoreCount',
      ecsCount: 'EcsCount',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      coreCount: 'number',
      ecsCount: 'number',
      version: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateMultiUserInstancesRequestMemberInstances extends $dara.Model {
  /**
   * @remarks
   * The Alibaba Cloud account UID of the member.
   * 
   * @example
   * 1766185894104675
   */
  aliUid?: number;
  /**
   * @remarks
   * The anti-ransomware capacity allocated to the member. Unit: GB.
   * 
   * @example
   * 10
   */
  antiRansomwareCapacity?: number;
  /**
   * @remarks
   * The billing method. Valid values:
   * - **PREPAID**: subscription
   * - **POSTPAID** (default): pay-as-you-go
   * 
   * @example
   * PREPAID
   */
  chargeType?: string;
  /**
   * @remarks
   * The number of cloud platform configuration check scans allocated to the member. Unit: scans per month.
   * 
   * @example
   * 0
   */
  cspmCapacity?: number;
  /**
   * @remarks
   * The number of cloud platform configuration check instance authorizations allocated to the member accounts.
   * 
   * @example
   * 0
   */
  cspmInstanceCapacity?: number;
  /**
   * @remarks
   * The number of honeypot authorizations allocated to the member.
   * 
   * @example
   * 0
   */
  honeypotCapacity?: number;
  /**
   * @remarks
   * The number of image scan authorizations allocated to the member.
   * 
   * @example
   * 1
   */
  imageScanCapacity?: number;
  /**
   * @remarks
   * The instance ID of the Security Center purchased by the member accounts.
   * 
   * @example
   * sas-p0anpb26my69
   */
  instanceId?: string;
  /**
   * @remarks
   * The operation type. Valid values:  
   * - **ADD**: add 
   * - **CHANGE**: change
   * - **DEL**: delete
   * 
   * @example
   * CHANGE
   */
  optType?: string;
  /**
   * @remarks
   * The synthetic order ID pre-registered by the frontend for custom binding during new purchases. This is not a real transaction order ID. If you specify this parameter, the system uses it and skips the default binding. If you do not specify this parameter, the backend generates an ID and performs the default binding.
   * 
   * @example
   * 123
   */
  orderId?: number;
  /**
   * @remarks
   * The application protection quota allocated to the member. Unit: quotas per month.
   * 
   * @example
   * 0
   */
  raspCapacity?: number;
  /**
   * @remarks
   * The number of malicious file detection SDK authorizations allocated to the member.
   * 
   * @example
   * 10
   */
  sdkCapacity?: number;
  /**
   * @remarks
   * The log storage capacity allocated to the member. Unit: GB.
   * 
   * @example
   * 10
   */
  slsCapacity?: number;
  /**
   * @remarks
   * The instance status of the member accounts. Valid values:
   * - **1**: valid
   * - **2**: invalid
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The threat analysis capacity allocated to the member. Unit: GB.
   * 
   * @example
   * 10
   */
  threatAnalysisCapacity?: number;
  /**
   * @remarks
   * The log ingestion traffic for Cloud Threat Detection and Response allocated to the member. Unit: GB per day.
   * 
   * @example
   * 0
   */
  threatAnalysisFlow?: number;
  /**
   * @remarks
   * The Security Center edition to bind. Valid values:  
   * - **1**: Free Edition 
   * - **3**: Enterprise Edition
   * - **5**: Premium Edition
   * - **6**: Anti-virus Edition    
   * - **7**: Ultimate Edition
   * 
   * @example
   * 7
   */
  version?: string;
  /**
   * @remarks
   * The authorization usage information of the member accounts.
   */
  versionSummary?: UpdateMultiUserInstancesRequestMemberInstancesVersionSummary[];
  /**
   * @remarks
   * The number of web tamper-proofing authorizations allocated to the member.
   * 
   * @example
   * 0
   */
  webLockCapacity?: number;
  static names(): { [key: string]: string } {
    return {
      aliUid: 'AliUid',
      antiRansomwareCapacity: 'AntiRansomwareCapacity',
      chargeType: 'ChargeType',
      cspmCapacity: 'CspmCapacity',
      cspmInstanceCapacity: 'CspmInstanceCapacity',
      honeypotCapacity: 'HoneypotCapacity',
      imageScanCapacity: 'ImageScanCapacity',
      instanceId: 'InstanceId',
      optType: 'OptType',
      orderId: 'OrderId',
      raspCapacity: 'RaspCapacity',
      sdkCapacity: 'SdkCapacity',
      slsCapacity: 'SlsCapacity',
      status: 'Status',
      threatAnalysisCapacity: 'ThreatAnalysisCapacity',
      threatAnalysisFlow: 'ThreatAnalysisFlow',
      version: 'Version',
      versionSummary: 'VersionSummary',
      webLockCapacity: 'WebLockCapacity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliUid: 'number',
      antiRansomwareCapacity: 'number',
      chargeType: 'string',
      cspmCapacity: 'number',
      cspmInstanceCapacity: 'number',
      honeypotCapacity: 'number',
      imageScanCapacity: 'number',
      instanceId: 'string',
      optType: 'string',
      orderId: 'number',
      raspCapacity: 'number',
      sdkCapacity: 'number',
      slsCapacity: 'number',
      status: 'number',
      threatAnalysisCapacity: 'number',
      threatAnalysisFlow: 'number',
      version: 'string',
      versionSummary: { 'type': 'array', 'itemType': UpdateMultiUserInstancesRequestMemberInstancesVersionSummary },
      webLockCapacity: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.versionSummary)) {
      $dara.Model.validateArray(this.versionSummary);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateMultiUserInstancesRequest extends $dara.Model {
  /**
   * @remarks
   * The member instances.
   */
  memberInstances?: UpdateMultiUserInstancesRequestMemberInstances[];
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      memberInstances: 'MemberInstances',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      memberInstances: { 'type': 'array', 'itemType': UpdateMultiUserInstancesRequestMemberInstances },
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.memberInstances)) {
      $dara.Model.validateArray(this.memberInstances);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

