// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAudioAppAndBindingShrinkRequest extends $dara.Model {
  appId?: string;
  appName?: string;
  modelConfigShrink?: string;
  prompt?: string;
  workspaceId?: string;
  static names(): { [key: string]: string } {
    return {
      appId: 'AppId',
      appName: 'AppName',
      modelConfigShrink: 'ModelConfig',
      prompt: 'Prompt',
      workspaceId: 'WorkspaceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appId: 'string',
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

