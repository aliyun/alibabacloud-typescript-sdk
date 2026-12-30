// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


/**
 */
export class FindLatestUserCodeResponseBodyDataPromotionCode extends $dara.Model {
  activityCode?: string;
  effectiveTime?: string;
  expireTime?: string;
  id?: number;
  niche?: number;
  ownerHid?: number;
  ownerId?: number;
  promotionCode?: string;
  restrictAllUser?: number;
  restrictSingleUser?: number;
  suitableCrow?: number;
  static names(): { [key: string]: string } {
    return {
      activityCode: 'activityCode',
      effectiveTime: 'effectiveTime',
      expireTime: 'expireTime',
      id: 'id',
      niche: 'niche',
      ownerHid: 'ownerHid',
      ownerId: 'ownerId',
      promotionCode: 'promotionCode',
      restrictAllUser: 'restrictAllUser',
      restrictSingleUser: 'restrictSingleUser',
      suitableCrow: 'suitableCrow',
    };
  }

  static types(): { [key: string]: any } {
    return {
      activityCode: 'string',
      effectiveTime: 'string',
      expireTime: 'string',
      id: 'number',
      niche: 'number',
      ownerHid: 'number',
      ownerId: 'number',
      promotionCode: 'string',
      restrictAllUser: 'number',
      restrictSingleUser: 'number',
      suitableCrow: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class FindLatestUserCodeResponseBodyData extends $dara.Model {
  promotionCode?: FindLatestUserCodeResponseBodyDataPromotionCode[];
  static names(): { [key: string]: string } {
    return {
      promotionCode: 'PromotionCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      promotionCode: { 'type': 'array', 'itemType': FindLatestUserCodeResponseBodyDataPromotionCode },
    };
  }

  validate() {
    if(Array.isArray(this.promotionCode)) {
      $dara.Model.validateArray(this.promotionCode);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class FindLatestUserCodeResponseBody extends $dara.Model {
  code?: string;
  data?: FindLatestUserCodeResponseBodyData;
  msg?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      data: 'data',
      msg: 'msg',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: FindLatestUserCodeResponseBodyData,
      msg: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

