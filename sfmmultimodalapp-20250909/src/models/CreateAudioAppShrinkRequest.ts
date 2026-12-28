// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAudioAppShrinkRequest extends $dara.Model {
  appName?: string;
  modelConfigShrink?: string;
  prompt?: string;
  /**
   * @example
   * llm-xxx
   */
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      appName: 'AppName',
      modelConfigShrink: 'ModelConfig',
      prompt: 'Prompt',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appName: 'string',
      modelConfigShrink: 'string',
      prompt: 'string',
      workspaceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

