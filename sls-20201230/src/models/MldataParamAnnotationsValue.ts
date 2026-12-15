// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MLDataParamAnnotationsValue extends $dara.Model {
  /**
   * @remarks
   * The aliuid of the annotator.
   * 
   * @example
   * 3423423543524523412
   */
  annotatedBy?: string;
  /**
   * @remarks
   * The update timestamp.
   * 
   * @example
   * 1694761550
   */
  updateTime?: number;
  /**
   * @remarks
   * The annotation results.
   * 
   * @example
   * [{"result": "SPIKE_UP_TYPE"}]
   */
  results?: { [key: string]: string }[];
  static names(): { [key: string]: string } {
    return {
      annotatedBy: 'annotatedBy',
      updateTime: 'updateTime',
      results: 'results',
    };
  }

  static types(): { [key: string]: any } {
    return {
      annotatedBy: 'string',
      updateTime: 'number',
      results: { 'type': 'array', 'itemType': { 'type': 'map', 'keyType': 'string', 'valueType': 'string' } },
    };
  }

  validate() {
    if(Array.isArray(this.results)) {
      $dara.Model.validateArray(this.results);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

