// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GenerateCopilotStreamResponseRequest extends $dara.Model {
  /**
   * @remarks
   * The input parameters for the Copilot LLM service. Refer to the standard LLM API input parameter dictionary, convert it to a string, and pass it to llmParamString.
   * 
   * @example
   * "{\"model\":\"Qwen-7B-Chat\",\"temperature\":0.9,\"max_tokens\":1000,\"top_p\":1,\"frequency_penalty\":0.0,\"presence_penalty\":0.6,\"messages\":[{\"role\":\"user\",\"content\":\"I am an OS engineer\"},{\"role\":\"assistant\",\"content\":\"Hello. I am an AI language model, and I am happy to help you. How can I assist you today?\"},{\"role\":\"user\",\"content\":\"Do you know what Alinux is?\"}]}"
   */
  llmParamString?: string;
  static names(): { [key: string]: string } {
    return {
      llmParamString: 'llmParamString',
    };
  }

  static types(): { [key: string]: any } {
    return {
      llmParamString: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

