// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PushDeviceNotificationRequestTenantInfo extends $dara.Model {
  /**
   * @remarks
   * Cat Spirit application ID obtained after creating an application in [Developer Platform - Skill Applications].
   * 
   * @example
   * 12797******304102
   */
  subjectId?: string;
  static names(): { [key: string]: string } {
    return {
      subjectId: 'SubjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      subjectId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PushDeviceNotificationRequestBodySendTarget extends $dara.Model {
  /**
   * @remarks
   * The identity value corresponding to the push target type.
   * 
   * @example
   * 2VpiDQ6aMjxz******Eo7r6e08oIVZ3fKrm5TyEfY=
   */
  targetIdentity?: string;
  /**
   * @remarks
   * The target type for push, used to obtain the corresponding device type.  
   * DEVICE_UNION_ID: Device unionId  
   * DEVICE_OPEN_ID: Device openId
   * 
   * @example
   * DEVICE_OPEN_ID
   */
  targetType?: string;
  static names(): { [key: string]: string } {
    return {
      targetIdentity: 'TargetIdentity',
      targetType: 'TargetType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      targetIdentity: 'string',
      targetType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PushDeviceNotificationRequestBody extends $dara.Model {
  /**
   * @remarks
   * Entity key
   * 
   * This parameter is required.
   * 
   * @example
   * 1923792******8R7392
   */
  encodeKey?: string;
  /**
   * @remarks
   * Entity type
   * 
   * This parameter is required.
   * 
   * @example
   * PROJECT_ID
   */
  encodeType?: string;
  /**
   * @remarks
   * Debug flag
   * 
   * @example
   * false
   */
  isDebug?: boolean;
  /**
   * @remarks
   * Message template ID obtained when applying for a message template on the Tmall Genie application platform.
   * 
   * This parameter is required.
   * 
   * @example
   * 2iU81*****G9elJ
   */
  messageTemplateId?: string;
  /**
   * @remarks
   * Organization identifier. This parameter is required only when the push type is XX_UNION_XX. If you obtain MAOJING device or user identifiers through multiple channels and need interoperability among them, you must request an organization from the platform. After approval, the platform will assign an organization identifier.
   * 
   * @example
   * 29837******2938
   */
  organizationId?: string;
  /**
   * @remarks
   * Placeholder information. For example, if the template is [Hello, {nick}!], this can be: {"nick":"Sweetie"}.
   */
  placeHolder?: { [key: string]: string };
  /**
   * @remarks
   * Target information for message push.
   * 
   * This parameter is required.
   */
  sendTarget?: PushDeviceNotificationRequestBodySendTarget;
  static names(): { [key: string]: string } {
    return {
      encodeKey: 'EncodeKey',
      encodeType: 'EncodeType',
      isDebug: 'IsDebug',
      messageTemplateId: 'MessageTemplateId',
      organizationId: 'OrganizationId',
      placeHolder: 'PlaceHolder',
      sendTarget: 'SendTarget',
    };
  }

  static types(): { [key: string]: any } {
    return {
      encodeKey: 'string',
      encodeType: 'string',
      isDebug: 'boolean',
      messageTemplateId: 'string',
      organizationId: 'string',
      placeHolder: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      sendTarget: PushDeviceNotificationRequestBodySendTarget,
    };
  }

  validate() {
    if(this.placeHolder) {
      $dara.Model.validateMap(this.placeHolder);
    }
    if(this.sendTarget && typeof (this.sendTarget as any).validate === 'function') {
      (this.sendTarget as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class PushDeviceNotificationRequest extends $dara.Model {
  /**
   * @remarks
   * Identity information.
   */
  tenantInfo?: PushDeviceNotificationRequestTenantInfo;
  /**
   * @remarks
   * Input parameter object for message push.
   */
  body?: PushDeviceNotificationRequestBody;
  static names(): { [key: string]: string } {
    return {
      tenantInfo: 'TenantInfo',
      body: 'body',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tenantInfo: PushDeviceNotificationRequestTenantInfo,
      body: PushDeviceNotificationRequestBody,
    };
  }

  validate() {
    if(this.tenantInfo && typeof (this.tenantInfo as any).validate === 'function') {
      (this.tenantInfo as any).validate();
    }
    if(this.body && typeof (this.body as any).validate === 'function') {
      (this.body as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

