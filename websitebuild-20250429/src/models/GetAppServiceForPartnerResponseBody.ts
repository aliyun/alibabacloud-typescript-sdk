// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAppServiceForPartnerResponseBodyModuleProfile extends $dara.Model {
  /**
   * @remarks
   * The design delivery version recorded when the design service was purchased. Partners use this version to identify the delivery rules of the order.
   * 
   * @example
   * V2.0
   */
  designDeliveryVersion?: string;
  /**
   * @remarks
   * The design type code recorded in the original service order.
   * 
   * @example
   * home
   */
  designType?: string;
  /**
   * @remarks
   * The service specification code recorded in the original service order.
   * 
   * @example
   * basic
   */
  serviceSpec?: string;
  static names(): { [key: string]: string } {
    return {
      designDeliveryVersion: 'DesignDeliveryVersion',
      designType: 'DesignType',
      serviceSpec: 'ServiceSpec',
    };
  }

  static types(): { [key: string]: any } {
    return {
      designDeliveryVersion: 'string',
      designType: 'string',
      serviceSpec: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAppServiceForPartnerResponseBodyModule extends $dara.Model {
  /**
   * @remarks
   * The ID of the original Wanxiaozhi design service order.
   * 
   * @example
   * WD20261218000000000001
   */
  bizId?: string;
  /**
   * @remarks
   * The expiration time of the original design service order. The format is yyyy-MM-dd HH:mm:ss. The string does not contain a time zone offset.
   * 
   * @example
   * 2027-01-18 09:00:00
   */
  endTime?: string;
  /**
   * @remarks
   * The ESP service production business ID of the original design service.
   * 
   * @example
   * P20261218000000000001
   */
  espBizId?: string;
  /**
   * @remarks
   * The ID of the website instance bound to the original design service order.
   * 
   * @example
   * WS20261218000000000001
   */
  instanceBizId?: string;
  /**
   * @remarks
   * The service name recorded in the original service order.
   * 
   * @example
   * Website design service
   */
  name?: string;
  /**
   * @remarks
   * The design type, specifications, and delivery version written to the original service order when the order was placed.
   */
  profile?: GetAppServiceForPartnerResponseBodyModuleProfile;
  /**
   * @remarks
   * The ID of the delivery flow saved by Wanxiaozhi. This value may be empty if the synchronization is not completed.
   * 
   * @example
   * flow-design-7291
   */
  slug?: string;
  /**
   * @remarks
   * The effective period of the original design service order. The format is yyyy-MM-dd HH:mm:ss. The character string does not contain a time zone offset.
   * 
   * @example
   * 2026-12-18 09:00:00
   */
  startTime?: string;
  /**
   * @remarks
   * The status of the original design service order. Valid values:
   * - in_service: The service is in progress.
   * - finished: The service is completed.
   * - expired: The service has expired.
   * - released: The service is released.
   * 
   * @example
   * in_service
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      endTime: 'EndTime',
      espBizId: 'EspBizId',
      instanceBizId: 'InstanceBizId',
      name: 'Name',
      profile: 'Profile',
      slug: 'Slug',
      startTime: 'StartTime',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      endTime: 'string',
      espBizId: 'string',
      instanceBizId: 'string',
      name: 'string',
      profile: GetAppServiceForPartnerResponseBodyModuleProfile,
      slug: 'string',
      startTime: 'string',
      status: 'string',
    };
  }

  validate() {
    if(this.profile && typeof (this.profile as any).validate === 'function') {
      (this.profile as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAppServiceForPartnerResponseBody extends $dara.Model {
  /**
   * @remarks
   * The details of the queried original design service order, including the business ID, status, and delivery flow association.
   */
  module?: GetAppServiceForPartnerResponseBodyModule;
  /**
   * @remarks
   * The unique identifier of the OpenAPI request, used for log troubleshooting and joint debugging.
   * 
   * @example
   * 4F795B1E-6214-4B2F-8D98-308C1CD0A6DA
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      module: 'Module',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      module: GetAppServiceForPartnerResponseBodyModule,
      requestId: 'string',
    };
  }

  validate() {
    if(this.module && typeof (this.module as any).validate === 'function') {
      (this.module as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

