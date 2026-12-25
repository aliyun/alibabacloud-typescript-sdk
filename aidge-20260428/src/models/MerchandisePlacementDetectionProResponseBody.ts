// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MerchandisePlacementDetectionProResponseBodyDataDataTop1 extends $dara.Model {
  /**
   * @example
   * 0.89
   */
  score?: number;
  /**
   * @example
   * 176079
   */
  skuId?: string;
  /**
   * @example
   * 光明牛奶500ml
   */
  skuName?: string;
  static names(): { [key: string]: string } {
    return {
      score: 'Score',
      skuId: 'SkuId',
      skuName: 'SkuName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      score: 'number',
      skuId: 'string',
      skuName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class MerchandisePlacementDetectionProResponseBodyDataDataTopk extends $dara.Model {
  /**
   * @example
   * 2
   */
  rank?: number;
  /**
   * @example
   * 0.82
   */
  score?: number;
  /**
   * @example
   * 50032804
   */
  skuId?: string;
  /**
   * @example
   * 王饺子
   */
  skuName?: string;
  static names(): { [key: string]: string } {
    return {
      rank: 'Rank',
      score: 'Score',
      skuId: 'SkuId',
      skuName: 'SkuName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      rank: 'number',
      score: 'number',
      skuId: 'string',
      skuName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class MerchandisePlacementDetectionProResponseBodyDataData extends $dara.Model {
  bbox?: number[];
  /**
   * @remarks
   * The index of the bounding box, starting from 1.
   * 
   * @example
   * 1
   */
  idx?: number;
  /**
   * **if can be null:**
   * true
   */
  top1?: MerchandisePlacementDetectionProResponseBodyDataDataTop1;
  topk?: MerchandisePlacementDetectionProResponseBodyDataDataTopk[];
  static names(): { [key: string]: string } {
    return {
      bbox: 'Bbox',
      idx: 'Idx',
      top1: 'Top1',
      topk: 'Topk',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bbox: { 'type': 'array', 'itemType': 'number' },
      idx: 'number',
      top1: MerchandisePlacementDetectionProResponseBodyDataDataTop1,
      topk: { 'type': 'array', 'itemType': MerchandisePlacementDetectionProResponseBodyDataDataTopk },
    };
  }

  validate() {
    if(Array.isArray(this.bbox)) {
      $dara.Model.validateArray(this.bbox);
    }
    if(this.top1 && typeof (this.top1 as any).validate === 'function') {
      (this.top1 as any).validate();
    }
    if(Array.isArray(this.topk)) {
      $dara.Model.validateArray(this.topk);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class MerchandisePlacementDetectionProResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The number of valid bounding boxes.
   * 
   * @example
   * 3
   */
  boxCount?: number;
  /**
   * @remarks
   * The list of detection details for each bounding box.
   */
  data?: MerchandisePlacementDetectionProResponseBodyDataData[];
  /**
   * @remarks
   * The usage information.
   * 
   * @example
   * {"ProcessingCount":1}
   */
  usageMap?: { [key: string]: number };
  static names(): { [key: string]: string } {
    return {
      boxCount: 'BoxCount',
      data: 'Data',
      usageMap: 'UsageMap',
    };
  }

  static types(): { [key: string]: any } {
    return {
      boxCount: 'number',
      data: { 'type': 'array', 'itemType': MerchandisePlacementDetectionProResponseBodyDataData },
      usageMap: { 'type': 'map', 'keyType': 'string', 'valueType': 'number' },
    };
  }

  validate() {
    if(Array.isArray(this.data)) {
      $dara.Model.validateArray(this.data);
    }
    if(this.usageMap) {
      $dara.Model.validateMap(this.usageMap);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class MerchandisePlacementDetectionProResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * success
   */
  code?: string;
  /**
   * @remarks
   * The detection results of the Pro edition.
   */
  data?: MerchandisePlacementDetectionProResponseBodyData;
  /**
   * @remarks
   * The return message or failure description.
   * 
   * @example
   * Success
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 70CBEFDF-BB17-1EB3-8A21-569F3124738F
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call is successful.
   * 
   * @example
   * True
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: MerchandisePlacementDetectionProResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'boolean',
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

