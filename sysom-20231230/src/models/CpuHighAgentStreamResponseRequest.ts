// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CpuHighAgentStreamResponseRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the input parameters for the high CPU agent service. Convert the standard LLM API input parameter dictionary to a string and pass it in the llmParamString parameter.
   * 
   * @example
   * "llmParamString": "{\"messages\": [{\"role\": \"user\", \"content\": \"Machine i-67890 of User12345 has high CPU usage in the last 2 minutes. Please analyze the cause based on the flame graph information of the last 2 minutes.\"}]}"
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

