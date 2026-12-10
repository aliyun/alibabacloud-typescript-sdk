// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ItemsEngineConfigsValue extends $dara.Model {
  /**
   * @remarks
   * The preview of the complete startup command generated for the current model based on the selected specification and inference engine. This is for display purposes only. DirectCommand is submitted only when the user explicitly overrides the command.
   * 
   * @example
   * vllm serve /model/Qwen3-32B --tensor-parallel-size 4 --port 5000
   */
  commandPreview?: string;
  /**
   * @remarks
   * The explicitly overridden model startup command. This parameter is empty if not configured.
   * 
   * @example
   * vllm serve /model/Qwen3-32B --tensor-parallel-size 4 --port 5000
   */
  directCommand?: string;
  /**
   * @remarks
   * The default model parameters for the inference engine. The case of business keys and the value types of nested JSON are preserved.
   * 
   * @example
   * {"--max-model-len":32768}
   */
  modelParams?: { [key: string]: any };
  static names(): { [key: string]: string } {
    return {
      commandPreview: 'CommandPreview',
      directCommand: 'DirectCommand',
      modelParams: 'ModelParams',
    };
  }

  static types(): { [key: string]: any } {
    return {
      commandPreview: 'string',
      directCommand: 'string',
      modelParams: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
    };
  }

  validate() {
    if(this.modelParams) {
      $dara.Model.validateMap(this.modelParams);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

