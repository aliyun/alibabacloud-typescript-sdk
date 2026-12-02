// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSasAttachRecordsRequest extends $dara.Model {
  /**
   * @remarks
   * The application ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 67e280fb866f097cf07d****
   */
  applicationId?: string;
  /**
   * @remarks
   * The region ID of the onboarded asset.
   * 
   * @example
   * cn-hangzhou
   */
  attachRegionId?: string;
  /**
   * @remarks
   * The accessed state of the RASP probe. Valid values:
   * - 0: All onboarded.
   * - 1: Partially onboarded.
   * - 2: Onboarding failed.
   * - 3: Onboarding.
   * - 4: Not onboarded.
   * 
   * @example
   * 0
   */
  attachState?: number;
  /**
   * @remarks
   * The RASP probe onboarding switch. Valid values:
   * - ON: Enabled.
   * - OFF: Disabled.
   * 
   * @example
   * ON
   */
  attachSwitch?: string;
  /**
   * @remarks
   * The UUID of the ECS asset in Security Center. If both EcsUuID and HostIdList are specified, only records that meet both conditions are returned.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  ecsUuID?: string;
  /**
   * @remarks
   * The host ID list. If both EcsUuID and HostIdList are specified, only records that meet both conditions are returned.
   */
  hostIdList?: string[];
  /**
   * @remarks
   * The RASP probe installation status. The value is a numeric string and has the same meaning as the response parameter InstallState. Valid values:
   * - 0: Installed.
   * - 1: Installing.
   * - 2: Installation failed.
   * - 3: Installation timed out.
   * - 4: Uninstalled.
   * - 5: Uninstalling.
   * - 6: Uninstallation failed.
   * - 7: Uninstallation timed out.
   * 
   * The list and count of host onboarding records are filtered based on this parameter. The list of SAE onboarding records is not filtered based on this parameter. If SaeAppId is specified, the SAE count is filtered based on this parameter. If SaeAppId is not specified, neither the merged SAE list nor the count is filtered based on this parameter.
   * 
   * @example
   * 0
   */
  installState?: string;
  /**
   * @remarks
   * The instance name.
   * 
   * @example
   * Name
   */
  instanceName?: string;
  /**
   * @remarks
   * The public IP address.
   * 
   * @example
   * 152.6.52.1
   */
  internetIp?: string;
  /**
   * @remarks
   * The private IP address.
   * 
   * @example
   * 127.0.0.1
   */
  intranetIp?: string;
  /**
   * @remarks
   * The compatibility parameter. This parameter does not affect the response.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The page number. Pages start from 1.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page. Valid values: 1 to 100.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the Serverless App Engine (SAE) application under the current account. The application is not required to belong to the application group specified by ApplicationId.
   * 
   * @example
   * 7171a6ca-d1cd-4928-8642-7d5cfe69****
   */
  saeAppId?: string;
  /**
   * @remarks
   * The name of the vendor to which the asset belongs.
   * 
   * @example
   * ALIYUN
   */
  vendorName?: string;
  static names(): { [key: string]: string } {
    return {
      applicationId: 'ApplicationId',
      attachRegionId: 'AttachRegionId',
      attachState: 'AttachState',
      attachSwitch: 'AttachSwitch',
      ecsUuID: 'EcsUuID',
      hostIdList: 'HostIdList',
      installState: 'InstallState',
      instanceName: 'InstanceName',
      internetIp: 'InternetIp',
      intranetIp: 'IntranetIp',
      lang: 'Lang',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      saeAppId: 'SaeAppId',
      vendorName: 'VendorName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      applicationId: 'string',
      attachRegionId: 'string',
      attachState: 'number',
      attachSwitch: 'string',
      ecsUuID: 'string',
      hostIdList: { 'type': 'array', 'itemType': 'string' },
      installState: 'string',
      instanceName: 'string',
      internetIp: 'string',
      intranetIp: 'string',
      lang: 'string',
      pageNumber: 'number',
      pageSize: 'number',
      saeAppId: 'string',
      vendorName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.hostIdList)) {
      $dara.Model.validateArray(this.hostIdList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

