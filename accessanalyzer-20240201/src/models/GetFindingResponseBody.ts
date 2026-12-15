// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetFindingResponseBodyFindingFindingDetailExternalAccessDetailSourcesDetailAccessPointDetail extends $dara.Model {
  /**
   * @remarks
   * The ARN of the OSS access point. This field is populated when Type is set to ACCESS_POINT.
   * 
   * @example
   * acs:oss:oss-cn-hangzhou:1234567890:accesspoint/my-ap
   */
  accessPointArn?: string;
  static names(): { [key: string]: string } {
    return {
      accessPointArn: 'AccessPointArn',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessPointArn: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailExternalAccessDetailSourcesDetail extends $dara.Model {
  /**
   * @remarks
   * The details of the Object Storage Service (OSS) access point.
   */
  accessPointDetail?: GetFindingResponseBodyFindingFindingDetailExternalAccessDetailSourcesDetailAccessPointDetail;
  /**
   * @remarks
   * The ACL type. This field is populated when Type is set to BUCKET_ACL.
   * 
   * @example
   * PUBLIC_READ
   */
  aclDetail?: string;
  static names(): { [key: string]: string } {
    return {
      accessPointDetail: 'AccessPointDetail',
      aclDetail: 'AclDetail',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessPointDetail: GetFindingResponseBodyFindingFindingDetailExternalAccessDetailSourcesDetailAccessPointDetail,
      aclDetail: 'string',
    };
  }

  validate() {
    if(this.accessPointDetail && typeof (this.accessPointDetail as any).validate === 'function') {
      (this.accessPointDetail as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailExternalAccessDetailSources extends $dara.Model {
  /**
   * @remarks
   * The details of the external access source.
   */
  detail?: GetFindingResponseBodyFindingFindingDetailExternalAccessDetailSourcesDetail;
  /**
   * @remarks
   * The type of the external access source.
   * 
   * @example
   * BUCKET_ACL
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      detail: 'Detail',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      detail: GetFindingResponseBodyFindingFindingDetailExternalAccessDetailSourcesDetail,
      type: 'string',
    };
  }

  validate() {
    if(this.detail && typeof (this.detail as any).validate === 'function') {
      (this.detail as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailExternalAccessDetail extends $dara.Model {
  /**
   * @remarks
   * The list of actions that external principals are allowed to perform.
   */
  action?: string[];
  /**
   * @remarks
   * The condition key-value pairs that restrict the actions external principals are allowed to perform.
   * 
   * @example
   * {"acs:SourceIp":"127.0.0.1/24"}
   */
  condition?: { [key: string]: string };
  /**
   * @remarks
   * Indicates whether the resource is publicly accessible.
   * 
   * @example
   * true
   */
  isPublic?: boolean;
  /**
   * @remarks
   * The information about the authorized external principals.
   * 
   * @example
   * {"RAM":"*"}
   */
  principal?: { [key: string]: string };
  /**
   * @remarks
   * The list of details about the sharing sources that allow external access.
   */
  sources?: GetFindingResponseBodyFindingFindingDetailExternalAccessDetailSources[];
  static names(): { [key: string]: string } {
    return {
      action: 'Action',
      condition: 'Condition',
      isPublic: 'IsPublic',
      principal: 'Principal',
      sources: 'Sources',
    };
  }

  static types(): { [key: string]: any } {
    return {
      action: { 'type': 'array', 'itemType': 'string' },
      condition: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      isPublic: 'boolean',
      principal: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      sources: { 'type': 'array', 'itemType': GetFindingResponseBodyFindingFindingDetailExternalAccessDetailSources },
    };
  }

  validate() {
    if(Array.isArray(this.action)) {
      $dara.Model.validateArray(this.action);
    }
    if(this.condition) {
      $dara.Model.validateMap(this.condition);
    }
    if(this.principal) {
      $dara.Model.validateMap(this.principal);
    }
    if(Array.isArray(this.sources)) {
      $dara.Model.validateArray(this.sources);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailInactiveRoleDetailIdentityDetail extends $dara.Model {
  /**
   * @remarks
   * The time when the identity (RAM user or role) was created. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2023-06-01T10:00:00Z
   */
  createdTime?: string;
  /**
   * @remarks
   * The unique ID of the identity.
   * 
   * @example
   * 28877424550******
   */
  id?: string;
  /**
   * @remarks
   * The time when the identity was last active. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-20T15:30:00Z
   */
  lastActiveTime?: string;
  static names(): { [key: string]: string } {
    return {
      createdTime: 'CreatedTime',
      id: 'Id',
      lastActiveTime: 'LastActiveTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdTime: 'string',
      id: 'string',
      lastActiveTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailInactiveRoleDetailServiceDetailsActionDetails extends $dara.Model {
  /**
   * @remarks
   * The action information of the cloud service.
   * 
   * @example
   * oss:GetObject
   */
  actionName?: string;
  /**
   * @remarks
   * Indicates whether the action is a privileged action.
   * 
   * @example
   * true
   */
  isPrivilege?: boolean;
  /**
   * @remarks
   * The date and time when the RAM identity last attempted to access the action. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-10T09:00:00Z
   */
  lastAccessedTime?: string;
  static names(): { [key: string]: string } {
    return {
      actionName: 'ActionName',
      isPrivilege: 'IsPrivilege',
      lastAccessedTime: 'LastAccessedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionName: 'string',
      isPrivilege: 'boolean',
      lastAccessedTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailInactiveRoleDetailServiceDetailsActionSummary extends $dara.Model {
  /**
   * @remarks
   * The number of actions accessed by the RAM identity under the service within the calculation period.
   * 
   * @example
   * 5
   */
  accessed?: number;
  /**
   * @remarks
   * The number of actions accessible to the RAM identity under the service.
   * 
   * @example
   * 20
   */
  granted?: number;
  static names(): { [key: string]: string } {
    return {
      accessed: 'Accessed',
      granted: 'Granted',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessed: 'number',
      granted: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailInactiveRoleDetailServiceDetails extends $dara.Model {
  /**
   * @remarks
   * The list of details about the actions accessible to the RAM identity under the service.
   */
  actionDetails?: GetFindingResponseBodyFindingFindingDetailInactiveRoleDetailServiceDetailsActionDetails[];
  /**
   * @remarks
   * The number of actions accessible to and accessed by the RAM identity under the service.
   */
  actionSummary?: GetFindingResponseBodyFindingFindingDetailInactiveRoleDetailServiceDetailsActionSummary;
  /**
   * @remarks
   * The date and time when the RAM identity last attempted to access the service. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-15T12:00:00Z
   */
  lastAccessedTime?: string;
  /**
   * @remarks
   * The RAM code of the cloud service.
   * 
   * @example
   * ram
   */
  RAMCode?: string;
  /**
   * @remarks
   * The list of associated cloud service codes.
   */
  serviceCodes?: string[];
  static names(): { [key: string]: string } {
    return {
      actionDetails: 'ActionDetails',
      actionSummary: 'ActionSummary',
      lastAccessedTime: 'LastAccessedTime',
      RAMCode: 'RAMCode',
      serviceCodes: 'ServiceCodes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionDetails: { 'type': 'array', 'itemType': GetFindingResponseBodyFindingFindingDetailInactiveRoleDetailServiceDetailsActionDetails },
      actionSummary: GetFindingResponseBodyFindingFindingDetailInactiveRoleDetailServiceDetailsActionSummary,
      lastAccessedTime: 'string',
      RAMCode: 'string',
      serviceCodes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.actionDetails)) {
      $dara.Model.validateArray(this.actionDetails);
    }
    if(this.actionSummary && typeof (this.actionSummary as any).validate === 'function') {
      (this.actionSummary as any).validate();
    }
    if(Array.isArray(this.serviceCodes)) {
      $dara.Model.validateArray(this.serviceCodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailInactiveRoleDetailServiceSummary extends $dara.Model {
  /**
   * @remarks
   * The number of cloud services accessed by the RAM identity within the calculation period.
   * 
   * @example
   * 3
   */
  accessed?: number;
  /**
   * @remarks
   * The number of cloud services accessible to the RAM identity.
   * 
   * @example
   * 10
   */
  granted?: number;
  static names(): { [key: string]: string } {
    return {
      accessed: 'Accessed',
      granted: 'Granted',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessed: 'number',
      granted: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailInactiveRoleDetail extends $dara.Model {
  /**
   * @remarks
   * The identity details.
   */
  identityDetail?: GetFindingResponseBodyFindingFindingDetailInactiveRoleDetailIdentityDetail;
  /**
   * @remarks
   * The list of details about the services accessible to the RAM identity.
   */
  serviceDetails?: GetFindingResponseBodyFindingFindingDetailInactiveRoleDetailServiceDetails[];
  /**
   * @remarks
   * The number of services accessible to and accessed by the RAM identity.
   */
  serviceSummary?: GetFindingResponseBodyFindingFindingDetailInactiveRoleDetailServiceSummary;
  static names(): { [key: string]: string } {
    return {
      identityDetail: 'IdentityDetail',
      serviceDetails: 'ServiceDetails',
      serviceSummary: 'ServiceSummary',
    };
  }

  static types(): { [key: string]: any } {
    return {
      identityDetail: GetFindingResponseBodyFindingFindingDetailInactiveRoleDetailIdentityDetail,
      serviceDetails: { 'type': 'array', 'itemType': GetFindingResponseBodyFindingFindingDetailInactiveRoleDetailServiceDetails },
      serviceSummary: GetFindingResponseBodyFindingFindingDetailInactiveRoleDetailServiceSummary,
    };
  }

  validate() {
    if(this.identityDetail && typeof (this.identityDetail as any).validate === 'function') {
      (this.identityDetail as any).validate();
    }
    if(Array.isArray(this.serviceDetails)) {
      $dara.Model.validateArray(this.serviceDetails);
    }
    if(this.serviceSummary && typeof (this.serviceSummary as any).validate === 'function') {
      (this.serviceSummary as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailInactiveUserDetailIdentityDetail extends $dara.Model {
  /**
   * @remarks
   * The time when the identity (RAM user or role) was created. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2023-06-01T10:00:00Z
   */
  createdTime?: string;
  /**
   * @remarks
   * The unique ID of the identity.
   * 
   * @example
   * 28877424550****
   */
  id?: string;
  /**
   * @remarks
   * The time when the identity was last active. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-20T15:30:00Z
   */
  lastActiveTime?: string;
  static names(): { [key: string]: string } {
    return {
      createdTime: 'CreatedTime',
      id: 'Id',
      lastActiveTime: 'LastActiveTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdTime: 'string',
      id: 'string',
      lastActiveTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailInactiveUserDetailServiceDetailsActionDetails extends $dara.Model {
  /**
   * @remarks
   * The action information of the cloud service.
   * 
   * @example
   * oss:GetObject
   */
  actionName?: string;
  /**
   * @remarks
   * Indicates whether the action is a privileged action.
   * 
   * @example
   * true
   */
  isPrivilege?: boolean;
  /**
   * @remarks
   * The date and time when the RAM identity last attempted to access the action. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-10T09:00:00Z
   */
  lastAccessedTime?: string;
  static names(): { [key: string]: string } {
    return {
      actionName: 'ActionName',
      isPrivilege: 'IsPrivilege',
      lastAccessedTime: 'LastAccessedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionName: 'string',
      isPrivilege: 'boolean',
      lastAccessedTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailInactiveUserDetailServiceDetailsActionSummary extends $dara.Model {
  /**
   * @remarks
   * The number of actions accessed by the RAM identity under the service within the calculation period.
   * 
   * @example
   * 5
   */
  accessed?: number;
  /**
   * @remarks
   * The number of actions accessible to the RAM identity under the service.
   * 
   * @example
   * 20
   */
  granted?: number;
  static names(): { [key: string]: string } {
    return {
      accessed: 'Accessed',
      granted: 'Granted',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessed: 'number',
      granted: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailInactiveUserDetailServiceDetails extends $dara.Model {
  /**
   * @remarks
   * The list of details about the actions accessible to the RAM identity under the service.
   */
  actionDetails?: GetFindingResponseBodyFindingFindingDetailInactiveUserDetailServiceDetailsActionDetails[];
  /**
   * @remarks
   * The number of actions accessible to and accessed by the RAM identity under the service.
   */
  actionSummary?: GetFindingResponseBodyFindingFindingDetailInactiveUserDetailServiceDetailsActionSummary;
  /**
   * @remarks
   * The date and time when the RAM identity last attempted to access the service. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-15T12:00:00Z
   */
  lastAccessedTime?: string;
  /**
   * @remarks
   * The RAM code of the cloud service.
   * 
   * @example
   * ram
   */
  RAMCode?: string;
  /**
   * @remarks
   * The list of associated cloud service codes.
   */
  serviceCodes?: string[];
  static names(): { [key: string]: string } {
    return {
      actionDetails: 'ActionDetails',
      actionSummary: 'ActionSummary',
      lastAccessedTime: 'LastAccessedTime',
      RAMCode: 'RAMCode',
      serviceCodes: 'ServiceCodes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionDetails: { 'type': 'array', 'itemType': GetFindingResponseBodyFindingFindingDetailInactiveUserDetailServiceDetailsActionDetails },
      actionSummary: GetFindingResponseBodyFindingFindingDetailInactiveUserDetailServiceDetailsActionSummary,
      lastAccessedTime: 'string',
      RAMCode: 'string',
      serviceCodes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.actionDetails)) {
      $dara.Model.validateArray(this.actionDetails);
    }
    if(this.actionSummary && typeof (this.actionSummary as any).validate === 'function') {
      (this.actionSummary as any).validate();
    }
    if(Array.isArray(this.serviceCodes)) {
      $dara.Model.validateArray(this.serviceCodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailInactiveUserDetailServiceSummary extends $dara.Model {
  /**
   * @remarks
   * The number of cloud services accessed by the RAM identity within the calculation period.
   * 
   * @example
   * 3
   */
  accessed?: number;
  /**
   * @remarks
   * The number of cloud services accessible to the RAM identity.
   * 
   * @example
   * 10
   */
  granted?: number;
  static names(): { [key: string]: string } {
    return {
      accessed: 'Accessed',
      granted: 'Granted',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessed: 'number',
      granted: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailInactiveUserDetail extends $dara.Model {
  /**
   * @remarks
   * The identity details.
   */
  identityDetail?: GetFindingResponseBodyFindingFindingDetailInactiveUserDetailIdentityDetail;
  /**
   * @remarks
   * The list of details about the services accessible to the RAM identity.
   */
  serviceDetails?: GetFindingResponseBodyFindingFindingDetailInactiveUserDetailServiceDetails[];
  /**
   * @remarks
   * The number of services accessible to and accessed by the RAM identity.
   */
  serviceSummary?: GetFindingResponseBodyFindingFindingDetailInactiveUserDetailServiceSummary;
  static names(): { [key: string]: string } {
    return {
      identityDetail: 'IdentityDetail',
      serviceDetails: 'ServiceDetails',
      serviceSummary: 'ServiceSummary',
    };
  }

  static types(): { [key: string]: any } {
    return {
      identityDetail: GetFindingResponseBodyFindingFindingDetailInactiveUserDetailIdentityDetail,
      serviceDetails: { 'type': 'array', 'itemType': GetFindingResponseBodyFindingFindingDetailInactiveUserDetailServiceDetails },
      serviceSummary: GetFindingResponseBodyFindingFindingDetailInactiveUserDetailServiceSummary,
    };
  }

  validate() {
    if(this.identityDetail && typeof (this.identityDetail as any).validate === 'function') {
      (this.identityDetail as any).validate();
    }
    if(Array.isArray(this.serviceDetails)) {
      $dara.Model.validateArray(this.serviceDetails);
    }
    if(this.serviceSummary && typeof (this.serviceSummary as any).validate === 'function') {
      (this.serviceSummary as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailOverPrivilegedRoleDetailIdentityDetail extends $dara.Model {
  /**
   * @remarks
   * The time when the identity (RAM user or role) was created. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2023-06-01T10:00:00Z
   */
  createdTime?: string;
  /**
   * @remarks
   * The unique ID of the identity.
   * 
   * @example
   * 28877424550****
   */
  id?: string;
  /**
   * @remarks
   * The time when the identity was last active. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-20T15:30:00Z
   */
  lastActiveTime?: string;
  static names(): { [key: string]: string } {
    return {
      createdTime: 'CreatedTime',
      id: 'Id',
      lastActiveTime: 'LastActiveTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdTime: 'string',
      id: 'string',
      lastActiveTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailOverPrivilegedRoleDetailServiceDetailsActionDetails extends $dara.Model {
  /**
   * @remarks
   * The action information of the cloud service.
   * 
   * @example
   * oss:GetObject
   */
  actionName?: string;
  /**
   * @remarks
   * Indicates whether the action is a privileged action.
   * 
   * @example
   * true
   */
  isPrivilege?: boolean;
  /**
   * @remarks
   * The date and time when the RAM identity last attempted to access the action. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-10T09:00:00Z
   */
  lastAccessedTime?: string;
  static names(): { [key: string]: string } {
    return {
      actionName: 'ActionName',
      isPrivilege: 'IsPrivilege',
      lastAccessedTime: 'LastAccessedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionName: 'string',
      isPrivilege: 'boolean',
      lastAccessedTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailOverPrivilegedRoleDetailServiceDetailsActionSummary extends $dara.Model {
  /**
   * @remarks
   * The number of actions accessed by the RAM identity under the service within the calculation period.
   * 
   * @example
   * 5
   */
  accessed?: number;
  /**
   * @remarks
   * The number of actions accessible to the RAM identity under the service.
   * 
   * @example
   * 20
   */
  granted?: number;
  static names(): { [key: string]: string } {
    return {
      accessed: 'Accessed',
      granted: 'Granted',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessed: 'number',
      granted: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailOverPrivilegedRoleDetailServiceDetails extends $dara.Model {
  /**
   * @remarks
   * The list of details about the actions accessible to the RAM identity under the service.
   */
  actionDetails?: GetFindingResponseBodyFindingFindingDetailOverPrivilegedRoleDetailServiceDetailsActionDetails[];
  /**
   * @remarks
   * The number of actions accessible to and accessed by the RAM identity under the service.
   */
  actionSummary?: GetFindingResponseBodyFindingFindingDetailOverPrivilegedRoleDetailServiceDetailsActionSummary;
  /**
   * @remarks
   * The date and time when the RAM identity last attempted to access the service. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-15T12:00:00Z
   */
  lastAccessedTime?: string;
  /**
   * @remarks
   * The RAM code of the cloud service.
   * 
   * @example
   * ram
   */
  RAMCode?: string;
  /**
   * @remarks
   * The list of associated cloud service codes.
   */
  serviceCodes?: string[];
  static names(): { [key: string]: string } {
    return {
      actionDetails: 'ActionDetails',
      actionSummary: 'ActionSummary',
      lastAccessedTime: 'LastAccessedTime',
      RAMCode: 'RAMCode',
      serviceCodes: 'ServiceCodes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionDetails: { 'type': 'array', 'itemType': GetFindingResponseBodyFindingFindingDetailOverPrivilegedRoleDetailServiceDetailsActionDetails },
      actionSummary: GetFindingResponseBodyFindingFindingDetailOverPrivilegedRoleDetailServiceDetailsActionSummary,
      lastAccessedTime: 'string',
      RAMCode: 'string',
      serviceCodes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.actionDetails)) {
      $dara.Model.validateArray(this.actionDetails);
    }
    if(this.actionSummary && typeof (this.actionSummary as any).validate === 'function') {
      (this.actionSummary as any).validate();
    }
    if(Array.isArray(this.serviceCodes)) {
      $dara.Model.validateArray(this.serviceCodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailOverPrivilegedRoleDetailServiceSummary extends $dara.Model {
  /**
   * @remarks
   * The number of cloud services accessed by the RAM identity within the calculation period.
   * 
   * @example
   * 3
   */
  accessed?: number;
  /**
   * @remarks
   * The number of cloud services accessible to the RAM identity.
   * 
   * @example
   * 10
   */
  granted?: number;
  static names(): { [key: string]: string } {
    return {
      accessed: 'Accessed',
      granted: 'Granted',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessed: 'number',
      granted: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailOverPrivilegedRoleDetail extends $dara.Model {
  /**
   * @remarks
   * The identity details.
   */
  identityDetail?: GetFindingResponseBodyFindingFindingDetailOverPrivilegedRoleDetailIdentityDetail;
  /**
   * @remarks
   * The list of details about the services accessible to the RAM identity.
   */
  serviceDetails?: GetFindingResponseBodyFindingFindingDetailOverPrivilegedRoleDetailServiceDetails[];
  /**
   * @remarks
   * The number of services accessible to and accessed by the RAM identity.
   */
  serviceSummary?: GetFindingResponseBodyFindingFindingDetailOverPrivilegedRoleDetailServiceSummary;
  static names(): { [key: string]: string } {
    return {
      identityDetail: 'IdentityDetail',
      serviceDetails: 'ServiceDetails',
      serviceSummary: 'ServiceSummary',
    };
  }

  static types(): { [key: string]: any } {
    return {
      identityDetail: GetFindingResponseBodyFindingFindingDetailOverPrivilegedRoleDetailIdentityDetail,
      serviceDetails: { 'type': 'array', 'itemType': GetFindingResponseBodyFindingFindingDetailOverPrivilegedRoleDetailServiceDetails },
      serviceSummary: GetFindingResponseBodyFindingFindingDetailOverPrivilegedRoleDetailServiceSummary,
    };
  }

  validate() {
    if(this.identityDetail && typeof (this.identityDetail as any).validate === 'function') {
      (this.identityDetail as any).validate();
    }
    if(Array.isArray(this.serviceDetails)) {
      $dara.Model.validateArray(this.serviceDetails);
    }
    if(this.serviceSummary && typeof (this.serviceSummary as any).validate === 'function') {
      (this.serviceSummary as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailOverPrivilegedUserDetailIdentityDetail extends $dara.Model {
  /**
   * @remarks
   * The time when the identity (RAM user or role) was created. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2023-06-01T10:00:00Z
   */
  createdTime?: string;
  /**
   * @remarks
   * The unique ID of the identity.
   * 
   * @example
   * 28877424550****
   */
  id?: string;
  /**
   * @remarks
   * The time when the identity was last active. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-20T15:30:00Z
   */
  lastActiveTime?: string;
  static names(): { [key: string]: string } {
    return {
      createdTime: 'CreatedTime',
      id: 'Id',
      lastActiveTime: 'LastActiveTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdTime: 'string',
      id: 'string',
      lastActiveTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailOverPrivilegedUserDetailServiceDetailsActionDetails extends $dara.Model {
  /**
   * @remarks
   * The action information of the cloud service.
   * 
   * @example
   * oss:GetObject
   */
  actionName?: string;
  /**
   * @remarks
   * Indicates whether the action is a privileged action.
   * 
   * @example
   * true
   */
  isPrivilege?: boolean;
  /**
   * @remarks
   * The date and time when the RAM identity last attempted to access the action. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-10T09:00:00Z
   */
  lastAccessedTime?: string;
  static names(): { [key: string]: string } {
    return {
      actionName: 'ActionName',
      isPrivilege: 'IsPrivilege',
      lastAccessedTime: 'LastAccessedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionName: 'string',
      isPrivilege: 'boolean',
      lastAccessedTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailOverPrivilegedUserDetailServiceDetailsActionSummary extends $dara.Model {
  /**
   * @remarks
   * The number of actions accessed by the RAM identity under the service within the calculation period.
   * 
   * @example
   * 5
   */
  accessed?: number;
  /**
   * @remarks
   * The operations that the RAM identity can access under this service.
   * 
   * @example
   * 20
   */
  granted?: number;
  static names(): { [key: string]: string } {
    return {
      accessed: 'Accessed',
      granted: 'Granted',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessed: 'number',
      granted: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailOverPrivilegedUserDetailServiceDetails extends $dara.Model {
  /**
   * @remarks
   * The list of details about the actions accessible to the RAM identity under the service.
   */
  actionDetails?: GetFindingResponseBodyFindingFindingDetailOverPrivilegedUserDetailServiceDetailsActionDetails[];
  /**
   * @remarks
   * The number of actions accessible to and accessed by the RAM identity under the service.
   */
  actionSummary?: GetFindingResponseBodyFindingFindingDetailOverPrivilegedUserDetailServiceDetailsActionSummary;
  /**
   * @remarks
   * The date and time when the RAM identity last attempted to access the service. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-15T12:00:00Z
   */
  lastAccessedTime?: string;
  /**
   * @remarks
   * The RAM code of the cloud service.
   * 
   * @example
   * ram
   */
  RAMCode?: string;
  /**
   * @remarks
   * The list of associated cloud service codes.
   */
  serviceCodes?: string[];
  static names(): { [key: string]: string } {
    return {
      actionDetails: 'ActionDetails',
      actionSummary: 'ActionSummary',
      lastAccessedTime: 'LastAccessedTime',
      RAMCode: 'RAMCode',
      serviceCodes: 'ServiceCodes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionDetails: { 'type': 'array', 'itemType': GetFindingResponseBodyFindingFindingDetailOverPrivilegedUserDetailServiceDetailsActionDetails },
      actionSummary: GetFindingResponseBodyFindingFindingDetailOverPrivilegedUserDetailServiceDetailsActionSummary,
      lastAccessedTime: 'string',
      RAMCode: 'string',
      serviceCodes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.actionDetails)) {
      $dara.Model.validateArray(this.actionDetails);
    }
    if(this.actionSummary && typeof (this.actionSummary as any).validate === 'function') {
      (this.actionSummary as any).validate();
    }
    if(Array.isArray(this.serviceCodes)) {
      $dara.Model.validateArray(this.serviceCodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailOverPrivilegedUserDetailServiceSummary extends $dara.Model {
  /**
   * @remarks
   * The number of cloud services accessed by the RAM identity within the calculation period.
   * 
   * @example
   * 3
   */
  accessed?: number;
  /**
   * @remarks
   * The number of cloud services accessible to the RAM identity.
   * 
   * @example
   * 10
   */
  granted?: number;
  static names(): { [key: string]: string } {
    return {
      accessed: 'Accessed',
      granted: 'Granted',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessed: 'number',
      granted: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailOverPrivilegedUserDetail extends $dara.Model {
  /**
   * @remarks
   * The identity details.
   */
  identityDetail?: GetFindingResponseBodyFindingFindingDetailOverPrivilegedUserDetailIdentityDetail;
  /**
   * @remarks
   * The list of details about the services accessible to the RAM identity.
   */
  serviceDetails?: GetFindingResponseBodyFindingFindingDetailOverPrivilegedUserDetailServiceDetails[];
  /**
   * @remarks
   * The number of services accessible to and accessed by the RAM identity.
   */
  serviceSummary?: GetFindingResponseBodyFindingFindingDetailOverPrivilegedUserDetailServiceSummary;
  static names(): { [key: string]: string } {
    return {
      identityDetail: 'IdentityDetail',
      serviceDetails: 'ServiceDetails',
      serviceSummary: 'ServiceSummary',
    };
  }

  static types(): { [key: string]: any } {
    return {
      identityDetail: GetFindingResponseBodyFindingFindingDetailOverPrivilegedUserDetailIdentityDetail,
      serviceDetails: { 'type': 'array', 'itemType': GetFindingResponseBodyFindingFindingDetailOverPrivilegedUserDetailServiceDetails },
      serviceSummary: GetFindingResponseBodyFindingFindingDetailOverPrivilegedUserDetailServiceSummary,
    };
  }

  validate() {
    if(this.identityDetail && typeof (this.identityDetail as any).validate === 'function') {
      (this.identityDetail as any).validate();
    }
    if(Array.isArray(this.serviceDetails)) {
      $dara.Model.validateArray(this.serviceDetails);
    }
    if(this.serviceSummary && typeof (this.serviceSummary as any).validate === 'function') {
      (this.serviceSummary as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationRoleDetailIdentityDetail extends $dara.Model {
  /**
   * @remarks
   * The time when the identity (RAM user or role) was created. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2023-06-01T10:00:00Z
   */
  createdTime?: string;
  /**
   * @remarks
   * The unique ID of the identity.
   * 
   * @example
   * 28877424550****
   */
  id?: string;
  /**
   * @remarks
   * The time when the identity was last active. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-20T15:30:00Z
   */
  lastActiveTime?: string;
  static names(): { [key: string]: string } {
    return {
      createdTime: 'CreatedTime',
      id: 'Id',
      lastActiveTime: 'LastActiveTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdTime: 'string',
      id: 'string',
      lastActiveTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationRoleDetailServiceDetailsActionDetails extends $dara.Model {
  /**
   * @remarks
   * The action information of the cloud service.
   * 
   * @example
   * oss:GetObject
   */
  actionName?: string;
  /**
   * @remarks
   * Indicates whether the action is a privileged action.
   * 
   * @example
   * true
   */
  isPrivilege?: boolean;
  /**
   * @remarks
   * The date and time when the RAM identity last attempted to access the action. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-10T09:00:00Z
   */
  lastAccessedTime?: string;
  static names(): { [key: string]: string } {
    return {
      actionName: 'ActionName',
      isPrivilege: 'IsPrivilege',
      lastAccessedTime: 'LastAccessedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionName: 'string',
      isPrivilege: 'boolean',
      lastAccessedTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationRoleDetailServiceDetailsActionSummary extends $dara.Model {
  /**
   * @remarks
   * The number of actions accessed by the RAM identity under the service within the calculation period.
   * 
   * @example
   * 5
   */
  accessed?: number;
  /**
   * @remarks
   * The operations that the RAM identity can access under this service.
   * 
   * @example
   * 20
   */
  granted?: number;
  static names(): { [key: string]: string } {
    return {
      accessed: 'Accessed',
      granted: 'Granted',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessed: 'number',
      granted: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationRoleDetailServiceDetails extends $dara.Model {
  /**
   * @remarks
   * The list of details about the actions accessible to the RAM identity under the service.
   */
  actionDetails?: GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationRoleDetailServiceDetailsActionDetails[];
  /**
   * @remarks
   * The number of actions accessible to and accessed by the RAM identity under the service.
   */
  actionSummary?: GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationRoleDetailServiceDetailsActionSummary;
  /**
   * @remarks
   * The date and time when the RAM identity last attempted to access the service. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-15T12:00:00Z
   */
  lastAccessedTime?: string;
  /**
   * @remarks
   * The RAM code of the cloud service.
   * 
   * @example
   * ram
   */
  RAMCode?: string;
  /**
   * @remarks
   * The list of associated cloud service codes.
   */
  serviceCodes?: string[];
  static names(): { [key: string]: string } {
    return {
      actionDetails: 'ActionDetails',
      actionSummary: 'ActionSummary',
      lastAccessedTime: 'LastAccessedTime',
      RAMCode: 'RAMCode',
      serviceCodes: 'ServiceCodes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionDetails: { 'type': 'array', 'itemType': GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationRoleDetailServiceDetailsActionDetails },
      actionSummary: GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationRoleDetailServiceDetailsActionSummary,
      lastAccessedTime: 'string',
      RAMCode: 'string',
      serviceCodes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.actionDetails)) {
      $dara.Model.validateArray(this.actionDetails);
    }
    if(this.actionSummary && typeof (this.actionSummary as any).validate === 'function') {
      (this.actionSummary as any).validate();
    }
    if(Array.isArray(this.serviceCodes)) {
      $dara.Model.validateArray(this.serviceCodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationRoleDetailServiceSummary extends $dara.Model {
  /**
   * @remarks
   * The number of cloud services accessed by the RAM identity within the calculation period.
   * 
   * @example
   * 3
   */
  accessed?: number;
  /**
   * @remarks
   * The number of cloud services accessible to the RAM identity.
   * 
   * @example
   * 10
   */
  granted?: number;
  static names(): { [key: string]: string } {
    return {
      accessed: 'Accessed',
      granted: 'Granted',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessed: 'number',
      granted: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationRoleDetail extends $dara.Model {
  /**
   * @remarks
   * The identity details.
   */
  identityDetail?: GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationRoleDetailIdentityDetail;
  /**
   * @remarks
   * The list of details about the services accessible to the RAM identity.
   */
  serviceDetails?: GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationRoleDetailServiceDetails[];
  /**
   * @remarks
   * The number of services accessible to and accessed by the RAM identity.
   */
  serviceSummary?: GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationRoleDetailServiceSummary;
  static names(): { [key: string]: string } {
    return {
      identityDetail: 'IdentityDetail',
      serviceDetails: 'ServiceDetails',
      serviceSummary: 'ServiceSummary',
    };
  }

  static types(): { [key: string]: any } {
    return {
      identityDetail: GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationRoleDetailIdentityDetail,
      serviceDetails: { 'type': 'array', 'itemType': GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationRoleDetailServiceDetails },
      serviceSummary: GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationRoleDetailServiceSummary,
    };
  }

  validate() {
    if(this.identityDetail && typeof (this.identityDetail as any).validate === 'function') {
      (this.identityDetail as any).validate();
    }
    if(Array.isArray(this.serviceDetails)) {
      $dara.Model.validateArray(this.serviceDetails);
    }
    if(this.serviceSummary && typeof (this.serviceSummary as any).validate === 'function') {
      (this.serviceSummary as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationUserDetailIdentityDetail extends $dara.Model {
  /**
   * @remarks
   * The time when the identity (RAM user or role) was created. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2023-06-01T10:00:00Z
   */
  createdTime?: string;
  /**
   * @remarks
   * The unique ID of the identity.
   * 
   * @example
   * 28877424550****
   */
  id?: string;
  /**
   * @remarks
   * The time when the identity was last active. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-20T15:30:00Z
   */
  lastActiveTime?: string;
  static names(): { [key: string]: string } {
    return {
      createdTime: 'CreatedTime',
      id: 'Id',
      lastActiveTime: 'LastActiveTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdTime: 'string',
      id: 'string',
      lastActiveTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationUserDetailServiceDetailsActionDetails extends $dara.Model {
  /**
   * @remarks
   * The action information of the cloud service.
   * 
   * @example
   * oss:GetObject
   */
  actionName?: string;
  /**
   * @remarks
   * Indicates whether the action is a privileged action.
   * 
   * @example
   * true
   */
  isPrivilege?: boolean;
  /**
   * @remarks
   * The date and time when the RAM identity last attempted to access the action. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-10T09:00:00Z
   */
  lastAccessedTime?: string;
  static names(): { [key: string]: string } {
    return {
      actionName: 'ActionName',
      isPrivilege: 'IsPrivilege',
      lastAccessedTime: 'LastAccessedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionName: 'string',
      isPrivilege: 'boolean',
      lastAccessedTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationUserDetailServiceDetailsActionSummary extends $dara.Model {
  /**
   * @remarks
   * The number of actions accessed by the RAM identity under the service within the calculation period.
   * 
   * @example
   * 5
   */
  accessed?: number;
  /**
   * @remarks
   * The operations that the RAM identity can access under this service.
   * 
   * @example
   * 20
   */
  granted?: number;
  static names(): { [key: string]: string } {
    return {
      accessed: 'Accessed',
      granted: 'Granted',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessed: 'number',
      granted: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationUserDetailServiceDetails extends $dara.Model {
  /**
   * @remarks
   * The list of details about the actions accessible to the RAM identity under the service.
   */
  actionDetails?: GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationUserDetailServiceDetailsActionDetails[];
  /**
   * @remarks
   * The number of actions accessible to and accessed by the RAM identity under the service.
   */
  actionSummary?: GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationUserDetailServiceDetailsActionSummary;
  /**
   * @remarks
   * The date and time when the RAM identity last attempted to access the service. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-15T12:00:00Z
   */
  lastAccessedTime?: string;
  /**
   * @remarks
   * The RAM code of the cloud service.
   * 
   * @example
   * ram
   */
  RAMCode?: string;
  /**
   * @remarks
   * The list of associated cloud service codes.
   */
  serviceCodes?: string[];
  static names(): { [key: string]: string } {
    return {
      actionDetails: 'ActionDetails',
      actionSummary: 'ActionSummary',
      lastAccessedTime: 'LastAccessedTime',
      RAMCode: 'RAMCode',
      serviceCodes: 'ServiceCodes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionDetails: { 'type': 'array', 'itemType': GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationUserDetailServiceDetailsActionDetails },
      actionSummary: GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationUserDetailServiceDetailsActionSummary,
      lastAccessedTime: 'string',
      RAMCode: 'string',
      serviceCodes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.actionDetails)) {
      $dara.Model.validateArray(this.actionDetails);
    }
    if(this.actionSummary && typeof (this.actionSummary as any).validate === 'function') {
      (this.actionSummary as any).validate();
    }
    if(Array.isArray(this.serviceCodes)) {
      $dara.Model.validateArray(this.serviceCodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationUserDetailServiceSummary extends $dara.Model {
  /**
   * @remarks
   * The number of cloud services accessed by the RAM identity within the calculation period.
   * 
   * @example
   * 3
   */
  accessed?: number;
  /**
   * @remarks
   * The number of cloud services accessible to the RAM identity.
   * 
   * @example
   * 10
   */
  granted?: number;
  static names(): { [key: string]: string } {
    return {
      accessed: 'Accessed',
      granted: 'Granted',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessed: 'number',
      granted: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationUserDetail extends $dara.Model {
  /**
   * @remarks
   * The identity details.
   */
  identityDetail?: GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationUserDetailIdentityDetail;
  /**
   * @remarks
   * The list of details about the services accessible to the RAM identity.
   */
  serviceDetails?: GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationUserDetailServiceDetails[];
  /**
   * @remarks
   * The number of services accessible to and accessed by the RAM identity.
   */
  serviceSummary?: GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationUserDetailServiceSummary;
  static names(): { [key: string]: string } {
    return {
      identityDetail: 'IdentityDetail',
      serviceDetails: 'ServiceDetails',
      serviceSummary: 'ServiceSummary',
    };
  }

  static types(): { [key: string]: any } {
    return {
      identityDetail: GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationUserDetailIdentityDetail,
      serviceDetails: { 'type': 'array', 'itemType': GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationUserDetailServiceDetails },
      serviceSummary: GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationUserDetailServiceSummary,
    };
  }

  validate() {
    if(this.identityDetail && typeof (this.identityDetail as any).validate === 'function') {
      (this.identityDetail as any).validate();
    }
    if(Array.isArray(this.serviceDetails)) {
      $dara.Model.validateArray(this.serviceDetails);
    }
    if(this.serviceSummary && typeof (this.serviceSummary as any).validate === 'function') {
      (this.serviceSummary as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailSuperRoleDetailIdentityDetail extends $dara.Model {
  /**
   * @remarks
   * The time when the identity (RAM user or role) was created. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2023-06-01T10:00:00Z
   */
  createdTime?: string;
  /**
   * @remarks
   * The unique ID of the identity.
   * 
   * @example
   * 28877424550****
   */
  id?: string;
  /**
   * @remarks
   * The time when the identity was last active. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-20T15:30:00Z
   */
  lastActiveTime?: string;
  static names(): { [key: string]: string } {
    return {
      createdTime: 'CreatedTime',
      id: 'Id',
      lastActiveTime: 'LastActiveTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdTime: 'string',
      id: 'string',
      lastActiveTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailSuperRoleDetailServiceDetailsActionDetails extends $dara.Model {
  /**
   * @remarks
   * The action information of the cloud service.
   * 
   * @example
   * oss:GetObject
   */
  actionName?: string;
  /**
   * @remarks
   * Indicates whether the action is a privileged action.
   * 
   * @example
   * true
   */
  isPrivilege?: boolean;
  /**
   * @remarks
   * The date and time when the RAM identity last attempted to access the action. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-10T09:00:00Z
   */
  lastAccessedTime?: string;
  static names(): { [key: string]: string } {
    return {
      actionName: 'ActionName',
      isPrivilege: 'IsPrivilege',
      lastAccessedTime: 'LastAccessedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionName: 'string',
      isPrivilege: 'boolean',
      lastAccessedTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailSuperRoleDetailServiceDetailsActionSummary extends $dara.Model {
  /**
   * @remarks
   * The number of actions accessed by the RAM identity under the service within the calculation period.
   * 
   * @example
   * 5
   */
  accessed?: number;
  /**
   * @remarks
   * The operations that the RAM identity can access under this service.
   * 
   * @example
   * 20
   */
  granted?: number;
  static names(): { [key: string]: string } {
    return {
      accessed: 'Accessed',
      granted: 'Granted',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessed: 'number',
      granted: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailSuperRoleDetailServiceDetails extends $dara.Model {
  /**
   * @remarks
   * The list of details about the actions accessible to the RAM identity under the service.
   */
  actionDetails?: GetFindingResponseBodyFindingFindingDetailSuperRoleDetailServiceDetailsActionDetails[];
  /**
   * @remarks
   * The number of actions accessible to and accessed by the RAM identity under the service.
   */
  actionSummary?: GetFindingResponseBodyFindingFindingDetailSuperRoleDetailServiceDetailsActionSummary;
  /**
   * @remarks
   * The date and time when the RAM identity last attempted to access the service. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-15T12:00:00Z
   */
  lastAccessedTime?: string;
  /**
   * @remarks
   * The RAM code of the cloud service.
   * 
   * @example
   * ram
   */
  RAMCode?: string;
  /**
   * @remarks
   * The list of associated cloud service codes.
   */
  serviceCodes?: string[];
  static names(): { [key: string]: string } {
    return {
      actionDetails: 'ActionDetails',
      actionSummary: 'ActionSummary',
      lastAccessedTime: 'LastAccessedTime',
      RAMCode: 'RAMCode',
      serviceCodes: 'ServiceCodes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionDetails: { 'type': 'array', 'itemType': GetFindingResponseBodyFindingFindingDetailSuperRoleDetailServiceDetailsActionDetails },
      actionSummary: GetFindingResponseBodyFindingFindingDetailSuperRoleDetailServiceDetailsActionSummary,
      lastAccessedTime: 'string',
      RAMCode: 'string',
      serviceCodes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.actionDetails)) {
      $dara.Model.validateArray(this.actionDetails);
    }
    if(this.actionSummary && typeof (this.actionSummary as any).validate === 'function') {
      (this.actionSummary as any).validate();
    }
    if(Array.isArray(this.serviceCodes)) {
      $dara.Model.validateArray(this.serviceCodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailSuperRoleDetailServiceSummary extends $dara.Model {
  /**
   * @remarks
   * The number of cloud services accessed by the RAM identity within the calculation period.
   * 
   * @example
   * 3
   */
  accessed?: number;
  /**
   * @remarks
   * The number of cloud services accessible to the RAM identity.
   * 
   * @example
   * 10
   */
  granted?: number;
  static names(): { [key: string]: string } {
    return {
      accessed: 'Accessed',
      granted: 'Granted',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessed: 'number',
      granted: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailSuperRoleDetail extends $dara.Model {
  /**
   * @remarks
   * The identity details.
   */
  identityDetail?: GetFindingResponseBodyFindingFindingDetailSuperRoleDetailIdentityDetail;
  /**
   * @remarks
   * The list of details about the services accessible to the RAM identity.
   */
  serviceDetails?: GetFindingResponseBodyFindingFindingDetailSuperRoleDetailServiceDetails[];
  /**
   * @remarks
   * The number of services accessible to and accessed by the RAM identity.
   */
  serviceSummary?: GetFindingResponseBodyFindingFindingDetailSuperRoleDetailServiceSummary;
  static names(): { [key: string]: string } {
    return {
      identityDetail: 'IdentityDetail',
      serviceDetails: 'ServiceDetails',
      serviceSummary: 'ServiceSummary',
    };
  }

  static types(): { [key: string]: any } {
    return {
      identityDetail: GetFindingResponseBodyFindingFindingDetailSuperRoleDetailIdentityDetail,
      serviceDetails: { 'type': 'array', 'itemType': GetFindingResponseBodyFindingFindingDetailSuperRoleDetailServiceDetails },
      serviceSummary: GetFindingResponseBodyFindingFindingDetailSuperRoleDetailServiceSummary,
    };
  }

  validate() {
    if(this.identityDetail && typeof (this.identityDetail as any).validate === 'function') {
      (this.identityDetail as any).validate();
    }
    if(Array.isArray(this.serviceDetails)) {
      $dara.Model.validateArray(this.serviceDetails);
    }
    if(this.serviceSummary && typeof (this.serviceSummary as any).validate === 'function') {
      (this.serviceSummary as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailSuperUserDetailIdentityDetail extends $dara.Model {
  /**
   * @remarks
   * The time when the identity (RAM user or role) was created. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2023-06-01T10:00:00Z
   */
  createdTime?: string;
  /**
   * @remarks
   * The unique ID of the identity.
   * 
   * @example
   * 28877424550******
   */
  id?: string;
  /**
   * @remarks
   * The time when the identity was last active. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-20T15:30:00Z
   */
  lastActiveTime?: string;
  static names(): { [key: string]: string } {
    return {
      createdTime: 'CreatedTime',
      id: 'Id',
      lastActiveTime: 'LastActiveTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdTime: 'string',
      id: 'string',
      lastActiveTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailSuperUserDetailServiceDetailsActionDetails extends $dara.Model {
  /**
   * @remarks
   * The action information of the cloud service.
   * 
   * @example
   * oss:GetObject
   */
  actionName?: string;
  /**
   * @remarks
   * Indicates whether the action is a privileged action.
   * 
   * @example
   * true
   */
  isPrivilege?: boolean;
  /**
   * @remarks
   * The date and time when the RAM identity last attempted to access the action. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-10T09:00:00Z
   */
  lastAccessedTime?: string;
  static names(): { [key: string]: string } {
    return {
      actionName: 'ActionName',
      isPrivilege: 'IsPrivilege',
      lastAccessedTime: 'LastAccessedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionName: 'string',
      isPrivilege: 'boolean',
      lastAccessedTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailSuperUserDetailServiceDetailsActionSummary extends $dara.Model {
  /**
   * @remarks
   * The number of actions accessed by the RAM identity under the service within the calculation period.
   * 
   * @example
   * 5
   */
  accessed?: number;
  /**
   * @remarks
   * The operations that the RAM identity can access under this service.
   * 
   * @example
   * 20
   */
  granted?: number;
  static names(): { [key: string]: string } {
    return {
      accessed: 'Accessed',
      granted: 'Granted',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessed: 'number',
      granted: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailSuperUserDetailServiceDetails extends $dara.Model {
  /**
   * @remarks
   * The list of details about the actions accessible to the RAM identity under the service.
   */
  actionDetails?: GetFindingResponseBodyFindingFindingDetailSuperUserDetailServiceDetailsActionDetails[];
  /**
   * @remarks
   * The number of actions accessible to and accessed by the RAM identity under the service.
   */
  actionSummary?: GetFindingResponseBodyFindingFindingDetailSuperUserDetailServiceDetailsActionSummary;
  /**
   * @remarks
   * The date and time when the RAM identity last attempted to access the service. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2024-01-15T12:00:00Z
   */
  lastAccessedTime?: string;
  /**
   * @remarks
   * The RAM code of the cloud service.
   * 
   * @example
   * ram
   */
  RAMCode?: string;
  /**
   * @remarks
   * The list of associated cloud service codes.
   */
  serviceCodes?: string[];
  static names(): { [key: string]: string } {
    return {
      actionDetails: 'ActionDetails',
      actionSummary: 'ActionSummary',
      lastAccessedTime: 'LastAccessedTime',
      RAMCode: 'RAMCode',
      serviceCodes: 'ServiceCodes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      actionDetails: { 'type': 'array', 'itemType': GetFindingResponseBodyFindingFindingDetailSuperUserDetailServiceDetailsActionDetails },
      actionSummary: GetFindingResponseBodyFindingFindingDetailSuperUserDetailServiceDetailsActionSummary,
      lastAccessedTime: 'string',
      RAMCode: 'string',
      serviceCodes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.actionDetails)) {
      $dara.Model.validateArray(this.actionDetails);
    }
    if(this.actionSummary && typeof (this.actionSummary as any).validate === 'function') {
      (this.actionSummary as any).validate();
    }
    if(Array.isArray(this.serviceCodes)) {
      $dara.Model.validateArray(this.serviceCodes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailSuperUserDetailServiceSummary extends $dara.Model {
  /**
   * @remarks
   * The number of cloud services accessed by the RAM identity within the calculation period.
   * 
   * @example
   * 3
   */
  accessed?: number;
  /**
   * @remarks
   * The number of cloud services accessible to the RAM identity.
   * 
   * @example
   * 10
   */
  granted?: number;
  static names(): { [key: string]: string } {
    return {
      accessed: 'Accessed',
      granted: 'Granted',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessed: 'number',
      granted: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetailSuperUserDetail extends $dara.Model {
  /**
   * @remarks
   * The identity details.
   */
  identityDetail?: GetFindingResponseBodyFindingFindingDetailSuperUserDetailIdentityDetail;
  /**
   * @remarks
   * The list of details about the services accessible to the RAM identity.
   */
  serviceDetails?: GetFindingResponseBodyFindingFindingDetailSuperUserDetailServiceDetails[];
  /**
   * @remarks
   * The number of services accessible to and accessed by the RAM identity.
   */
  serviceSummary?: GetFindingResponseBodyFindingFindingDetailSuperUserDetailServiceSummary;
  static names(): { [key: string]: string } {
    return {
      identityDetail: 'IdentityDetail',
      serviceDetails: 'ServiceDetails',
      serviceSummary: 'ServiceSummary',
    };
  }

  static types(): { [key: string]: any } {
    return {
      identityDetail: GetFindingResponseBodyFindingFindingDetailSuperUserDetailIdentityDetail,
      serviceDetails: { 'type': 'array', 'itemType': GetFindingResponseBodyFindingFindingDetailSuperUserDetailServiceDetails },
      serviceSummary: GetFindingResponseBodyFindingFindingDetailSuperUserDetailServiceSummary,
    };
  }

  validate() {
    if(this.identityDetail && typeof (this.identityDetail as any).validate === 'function') {
      (this.identityDetail as any).validate();
    }
    if(Array.isArray(this.serviceDetails)) {
      $dara.Model.validateArray(this.serviceDetails);
    }
    if(this.serviceSummary && typeof (this.serviceSummary as any).validate === 'function') {
      (this.serviceSummary as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFindingFindingDetail extends $dara.Model {
  /**
   * @remarks
   * The details of the external access analysis type.
   */
  externalAccessDetail?: GetFindingResponseBodyFindingFindingDetailExternalAccessDetail;
  /**
   * @remarks
   * The details of the inactive role type.
   */
  inactiveRoleDetail?: GetFindingResponseBodyFindingFindingDetailInactiveRoleDetail;
  /**
   * @remarks
   * The details of the inactive user type.
   */
  inactiveUserDetail?: GetFindingResponseBodyFindingFindingDetailInactiveUserDetail;
  /**
   * @remarks
   * The details of the over-privileged role type.
   */
  overPrivilegedRoleDetail?: GetFindingResponseBodyFindingFindingDetailOverPrivilegedRoleDetail;
  /**
   * @remarks
   * The details of the over-authorization user type.
   */
  overPrivilegedUserDetail?: GetFindingResponseBodyFindingFindingDetailOverPrivilegedUserDetail;
  /**
   * @remarks
   * The details of the privilege escalation role type.
   */
  privilegeEscalationRoleDetail?: GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationRoleDetail;
  /**
   * @remarks
   * The details of the privilege escalation user type.
   */
  privilegeEscalationUserDetail?: GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationUserDetail;
  /**
   * @remarks
   * The details of the super administrator role type.
   */
  superRoleDetail?: GetFindingResponseBodyFindingFindingDetailSuperRoleDetail;
  /**
   * @remarks
   * The details of the super administrator user type.
   */
  superUserDetail?: GetFindingResponseBodyFindingFindingDetailSuperUserDetail;
  static names(): { [key: string]: string } {
    return {
      externalAccessDetail: 'ExternalAccessDetail',
      inactiveRoleDetail: 'InactiveRoleDetail',
      inactiveUserDetail: 'InactiveUserDetail',
      overPrivilegedRoleDetail: 'OverPrivilegedRoleDetail',
      overPrivilegedUserDetail: 'OverPrivilegedUserDetail',
      privilegeEscalationRoleDetail: 'PrivilegeEscalationRoleDetail',
      privilegeEscalationUserDetail: 'PrivilegeEscalationUserDetail',
      superRoleDetail: 'SuperRoleDetail',
      superUserDetail: 'SuperUserDetail',
    };
  }

  static types(): { [key: string]: any } {
    return {
      externalAccessDetail: GetFindingResponseBodyFindingFindingDetailExternalAccessDetail,
      inactiveRoleDetail: GetFindingResponseBodyFindingFindingDetailInactiveRoleDetail,
      inactiveUserDetail: GetFindingResponseBodyFindingFindingDetailInactiveUserDetail,
      overPrivilegedRoleDetail: GetFindingResponseBodyFindingFindingDetailOverPrivilegedRoleDetail,
      overPrivilegedUserDetail: GetFindingResponseBodyFindingFindingDetailOverPrivilegedUserDetail,
      privilegeEscalationRoleDetail: GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationRoleDetail,
      privilegeEscalationUserDetail: GetFindingResponseBodyFindingFindingDetailPrivilegeEscalationUserDetail,
      superRoleDetail: GetFindingResponseBodyFindingFindingDetailSuperRoleDetail,
      superUserDetail: GetFindingResponseBodyFindingFindingDetailSuperUserDetail,
    };
  }

  validate() {
    if(this.externalAccessDetail && typeof (this.externalAccessDetail as any).validate === 'function') {
      (this.externalAccessDetail as any).validate();
    }
    if(this.inactiveRoleDetail && typeof (this.inactiveRoleDetail as any).validate === 'function') {
      (this.inactiveRoleDetail as any).validate();
    }
    if(this.inactiveUserDetail && typeof (this.inactiveUserDetail as any).validate === 'function') {
      (this.inactiveUserDetail as any).validate();
    }
    if(this.overPrivilegedRoleDetail && typeof (this.overPrivilegedRoleDetail as any).validate === 'function') {
      (this.overPrivilegedRoleDetail as any).validate();
    }
    if(this.overPrivilegedUserDetail && typeof (this.overPrivilegedUserDetail as any).validate === 'function') {
      (this.overPrivilegedUserDetail as any).validate();
    }
    if(this.privilegeEscalationRoleDetail && typeof (this.privilegeEscalationRoleDetail as any).validate === 'function') {
      (this.privilegeEscalationRoleDetail as any).validate();
    }
    if(this.privilegeEscalationUserDetail && typeof (this.privilegeEscalationUserDetail as any).validate === 'function') {
      (this.privilegeEscalationUserDetail as any).validate();
    }
    if(this.superRoleDetail && typeof (this.superRoleDetail as any).validate === 'function') {
      (this.superRoleDetail as any).validate();
    }
    if(this.superUserDetail && typeof (this.superUserDetail as any).validate === 'function') {
      (this.superUserDetail as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBodyFinding extends $dara.Model {
  /**
   * @remarks
   * The time when the resource was last analyzed. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2026-05-18T10:35:36Z
   */
  analyzedTime?: string;
  /**
   * @remarks
   * The time when the finding for the resource was created. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2026-05-18T10:35:36Z
   */
  createdTime?: string;
  /**
   * @remarks
   * The error message during the analysis process. The value is null if no error occurs.
   * 
   * @example
   * ACCESS_DENIED
   */
  error?: string;
  /**
   * @remarks
   * The finding details.
   */
  findingDetail?: GetFindingResponseBodyFindingFindingDetail;
  /**
   * @remarks
   * The type of the finding.
   * 
   * @example
   * PrivilegeEscalationUser
   */
  findingType?: string;
  /**
   * @remarks
   * Finding Id
   * 
   * @example
   * da167948-446e-4df8-b8cb-159a3930f148
   */
  id?: string;
  /**
   * @remarks
   * The ARN of the resource.
   * 
   * @example
   * acs:ram::1234567890123:user/user-example
   */
  resourceArn?: string;
  /**
   * @remarks
   * The ID of the account that owns the resource analyzed by the finding.
   * 
   * @example
   * 1234567890123
   */
  resourceOwnerAccount?: string;
  /**
   * @remarks
   * The type of the resource, formatted as the unified identifier definition for Alibaba Cloud resources.
   * 
   * @example
   * ACS::RAM::User
   */
  resourceType?: string;
  /**
   * @remarks
   * The status of the finding.
   * 
   * @example
   * Active
   */
  status?: string;
  /**
   * @remarks
   * The time when the finding for the resource was updated. The time is in ISO 8601 format and the UTC time zone.
   * 
   * @example
   * 2026-05-19T02:25:51Z
   */
  updatedTime?: string;
  static names(): { [key: string]: string } {
    return {
      analyzedTime: 'AnalyzedTime',
      createdTime: 'CreatedTime',
      error: 'Error',
      findingDetail: 'FindingDetail',
      findingType: 'FindingType',
      id: 'Id',
      resourceArn: 'ResourceArn',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceType: 'ResourceType',
      status: 'Status',
      updatedTime: 'UpdatedTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyzedTime: 'string',
      createdTime: 'string',
      error: 'string',
      findingDetail: GetFindingResponseBodyFindingFindingDetail,
      findingType: 'string',
      id: 'string',
      resourceArn: 'string',
      resourceOwnerAccount: 'string',
      resourceType: 'string',
      status: 'string',
      updatedTime: 'string',
    };
  }

  validate() {
    if(this.findingDetail && typeof (this.findingDetail as any).validate === 'function') {
      (this.findingDetail as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetFindingResponseBody extends $dara.Model {
  /**
   * @remarks
   * The finding information.
   */
  finding?: GetFindingResponseBodyFinding;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * DF8CE4A2-E2E8-57B5-B675-2E30416E9385
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      finding: 'Finding',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      finding: GetFindingResponseBodyFinding,
      requestId: 'string',
    };
  }

  validate() {
    if(this.finding && typeof (this.finding as any).validate === 'function') {
      (this.finding as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

