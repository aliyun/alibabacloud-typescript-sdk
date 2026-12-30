// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CheckCodeResponseBody extends $dara.Model {
  activityCode?: string;
  code?: string;
  effectiveTime?: string;
  expireTime?: string;
  id?: number;
  msg?: string;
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
      code: 'code',
      effectiveTime: 'effectiveTime',
      expireTime: 'expireTime',
      id: 'id',
      msg: 'msg',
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
      code: 'string',
      effectiveTime: 'string',
      expireTime: 'string',
      id: 'number',
      msg: 'string',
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

