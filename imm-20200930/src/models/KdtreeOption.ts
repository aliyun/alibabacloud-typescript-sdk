// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class KdtreeOption extends $dara.Model {
  /**
   * @remarks
   * The compression level. Valid values: 0 to 10. A larger value indicates better detail effects and a higher compression ratio.
   * 
   * @example
   * 5
   */
  compressionLevel?: number;
  /**
   * @remarks
   * The library name. Currently, Kdtree only supports draco. Default value: draco.
   * 
   * @example
   * draco
   */
  libraryName?: string;
  /**
   * @remarks
   * The number of quantization bits. Valid values: 0 to 31. A larger value preserves more details. A value of 0 indicates that vertex compression is not performed.
   * 
   * @example
   * 10
   */
  quantizationBits?: number;
  static names(): { [key: string]: string } {
    return {
      compressionLevel: 'CompressionLevel',
      libraryName: 'LibraryName',
      quantizationBits: 'QuantizationBits',
    };
  }

  static types(): { [key: string]: any } {
    return {
      compressionLevel: 'number',
      libraryName: 'string',
      quantizationBits: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

