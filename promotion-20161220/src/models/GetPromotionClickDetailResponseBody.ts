// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetPromotionClickDetailResponseBody extends $dara.Model {
  clickKey?: number;
  clickType?: number;
  clickUrl?: string;
  code?: string;
  eventName?: string;
  id?: number;
  media?: string;
  mediaType?: string;
  msg?: string;
  niche?: string;
  static names(): { [key: string]: string } {
    return {
      clickKey: 'clickKey',
      clickType: 'clickType',
      clickUrl: 'clickUrl',
      code: 'code',
      eventName: 'eventName',
      id: 'id',
      media: 'media',
      mediaType: 'mediaType',
      msg: 'msg',
      niche: 'niche',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clickKey: 'number',
      clickType: 'number',
      clickUrl: 'string',
      code: 'string',
      eventName: 'string',
      id: 'number',
      media: 'string',
      mediaType: 'string',
      msg: 'string',
      niche: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

