// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QwenScanOcrRequest extends $dara.Model {
  /**
   * @example
   * iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Y9Z4xkAAAAASUVORK5CYII=
   */
  dataBase64?: string;
  /**
   * @example
   * image
   */
  dataType?: string;
  /**
   * @example
   * https://example.com/images/sample.png
   */
  dataUrl?: string;
  /**
   * @example
   * {"function_option":"RecognizeGeneralDocument"}
   */
  inputConfigs?: string;
  /**
   * @example
   * ocr
   */
  serviceOption?: string;
  static names(): { [key: string]: string } {
    return {
      dataBase64: 'dataBase64',
      dataType: 'dataType',
      dataUrl: 'dataUrl',
      inputConfigs: 'inputConfigs',
      serviceOption: 'serviceOption',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataBase64: 'string',
      dataType: 'string',
      dataUrl: 'string',
      inputConfigs: 'string',
      serviceOption: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

