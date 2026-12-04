// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetInstanceAuthRangeResponseBodyInstanceAuthRange extends $dara.Model {
  /**
   * @remarks
   * The number of servers for Advanced Edition. Valid values:
   * 
   * - **1-2000000000**: Range.
   * - **1**: Step size.
   * 
   * @example
   * 1-2000000000:1
   */
  advancedCount?: string;
  /**
   * @remarks
   * The anti-ransomware capacity. Valid values:
   * 
   * - **1-9000000000**: Range.
   * - **10**: Step size.
   * 
   * @example
   * 0-9000000000:10
   */
  antiRansomwareCapacity?: string;
  /**
   * @remarks
   * The anti-ransomware service. Valid values:
   * - **0**: Not activated.
   * - **1**: Activated.
   * 
   * @example
   * 1
   */
  antiRansomwareService?: number;
  /**
   * @remarks
   * The number of cores for Anti-virus Edition. Valid values:
   * 
   * - **1-2000000000**: Range.
   * - **1**: Step size.
   * 
   * @example
   * 1-2000000000:1
   */
  antiVirusCore?: string;
  /**
   * @remarks
   * The number of cores for Ultimate Edition. Valid values:
   * 
   * - **1-2000000000**: Range.
   * - **1**: Step size.
   * 
   * @example
   * 1-2000000000:1
   */
  containerCore?: string;
  /**
   * @remarks
   * The number of servers for Ultimate Edition. Valid values:
   * 
   * - **1-2000000000**: Range.
   * - **1**: Step size.
   * 
   * @example
   * 1-2000000000:1
   */
  containerCount?: string;
  /**
   * @remarks
   * The number of cloud platform configuration checks. Valid values:
   * 
   * - **15000-9999999999**: Range.
   * - **55000**: Step size.
   * 
   * @example
   * 15000-9999999999:55000
   */
  cspmCapacity?: string;
  /**
   * @remarks
   * The instance authorization capacity for cloud platform configuration checks.
   * 
   * @example
   * 100
   */
  cspmInstanceCapacity?: string;
  /**
   * @remarks
   * The valid value range for the number of servers for Enterprise Edition. Valid values:
   * - **Value**: 1-2000000000.
   * - **Step size**: 1.
   * 
   * @example
   * 1-2000000000:1
   */
  enterpriseCount?: string;
  /**
   * @remarks
   * The number of cloud honeypot licenses. Valid values:
   * 
   * - **20-500**: Range.
   * - **1**: Step size.
   * 
   * @example
   * 20-500:1
   */
  honeypotCapacity?: string;
  /**
   * @remarks
   * The number of image scan licenses. Valid values:
   * 
   * - **1-200000**: Range.
   * - **20**: Step size.
   * 
   * @example
   * 0-200000:20
   */
  imageScanCapacity?: string;
  /**
   * @remarks
   * The application protection quota. Valid values:
   * 
   * - **1-100000000**: Range.
   * - **1**: Step size.
   * 
   * @example
   * 0-100000000:1
   */
  raspCapacity?: string;
  /**
   * @remarks
   * The number of malicious file detection SDK licenses. Valid values:
   * 
   * - **10-9999999999**: Range.
   * - **10**: Step size.
   * 
   * @example
   * 10-9999999999:10
   */
  sdkCapacity?: string;
  /**
   * @remarks
   * The log storage capacity. Valid values:
   * 
   * - **1-600000000**: Range.
   * - **10**: Step size.
   * 
   * @example
   * 0-600000000:10
   */
  slsCapacity?: string;
  /**
   * @remarks
   * The threat analysis capacity. Valid values:
   * 
   * - **1-9999999999**: Range.
   * - **1000**: Step size.
   * 
   * @example
   * 0-9999999999:1000
   */
  threatAnalysisCapacity?: string;
  /**
   * @remarks
   * The log ingestion traffic for threat detection and response. Valid values:
   * 
   * - **1-9999999999**: Range.
   * - **100**: Step size.
   * 
   * @example
   * 0-9999999999:100
   */
  threatAnalysisFlow?: string;
  /**
   * @remarks
   * The number of web tamper-proofing authorizations. Valid values:
   * 
   * - **1-9999**: Range.
   * - **1**: Step size.
   * 
   * @example
   * 0-9999:1
   */
  webLockCapacity?: string;
  static names(): { [key: string]: string } {
    return {
      advancedCount: 'AdvancedCount',
      antiRansomwareCapacity: 'AntiRansomwareCapacity',
      antiRansomwareService: 'AntiRansomwareService',
      antiVirusCore: 'AntiVirusCore',
      containerCore: 'ContainerCore',
      containerCount: 'ContainerCount',
      cspmCapacity: 'CspmCapacity',
      cspmInstanceCapacity: 'CspmInstanceCapacity',
      enterpriseCount: 'EnterpriseCount',
      honeypotCapacity: 'HoneypotCapacity',
      imageScanCapacity: 'ImageScanCapacity',
      raspCapacity: 'RaspCapacity',
      sdkCapacity: 'SdkCapacity',
      slsCapacity: 'SlsCapacity',
      threatAnalysisCapacity: 'ThreatAnalysisCapacity',
      threatAnalysisFlow: 'ThreatAnalysisFlow',
      webLockCapacity: 'WebLockCapacity',
    };
  }

  static types(): { [key: string]: any } {
    return {
      advancedCount: 'string',
      antiRansomwareCapacity: 'string',
      antiRansomwareService: 'number',
      antiVirusCore: 'string',
      containerCore: 'string',
      containerCount: 'string',
      cspmCapacity: 'string',
      cspmInstanceCapacity: 'string',
      enterpriseCount: 'string',
      honeypotCapacity: 'string',
      imageScanCapacity: 'string',
      raspCapacity: 'string',
      sdkCapacity: 'string',
      slsCapacity: 'string',
      threatAnalysisCapacity: 'string',
      threatAnalysisFlow: 'string',
      webLockCapacity: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetInstanceAuthRangeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The instance authorization range.
   */
  instanceAuthRange?: GetInstanceAuthRangeResponseBodyInstanceAuthRange;
  /**
   * @remarks
   * The ID of the request. This ID is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot and locate issues.
   * 
   * @example
   * F8B6F758-BCD4-597A-8A2C-DA5A552C****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceAuthRange: 'InstanceAuthRange',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceAuthRange: GetInstanceAuthRangeResponseBodyInstanceAuthRange,
      requestId: 'string',
    };
  }

  validate() {
    if(this.instanceAuthRange && typeof (this.instanceAuthRange as any).validate === 'function') {
      (this.instanceAuthRange as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

