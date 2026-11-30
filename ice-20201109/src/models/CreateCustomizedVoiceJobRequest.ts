// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCustomizedVoiceJobRequest extends $dara.Model {
  /**
   * @remarks
   * The gender. Valid values:
   * - female: Female.
   * - male: Male.
   * 
   * This parameter is required.
   * 
   * @example
   * female
   */
  gender?: string;
  /**
   * @remarks
   * The scenario. Valid values:
   * - story: Story.
   * - interaction: Interaction.
   * - navigation: Navigation.
   * 
   * This parameter is required.
   * 
   * @example
   * story
   */
  scenario?: string;
  /**
   * @remarks
   * The description of the voice.
   * - The description cannot exceed 256 characters in length.
   * 
   * @example
   * This is a personalized voice
   */
  voiceDesc?: string;
  /**
   * @remarks
   * The custom voice ID, which can be the English name or Pinyin of the voice.
   * 
   * - The ID cannot be the same as the ID of any other custom voice.
   * - The ID cannot exceed 32 characters in length.
   * - Only letters and digits are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * xiaozhuan
   */
  voiceId?: string;
  /**
   * @remarks
   * The name of the voice, which is typically a Chinese name.
   * - The name cannot exceed 32 characters in length.
   * 
   * @example
   * 小专
   */
  voiceName?: string;
  static names(): { [key: string]: string } {
    return {
      gender: 'Gender',
      scenario: 'Scenario',
      voiceDesc: 'VoiceDesc',
      voiceId: 'VoiceId',
      voiceName: 'VoiceName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gender: 'string',
      scenario: 'string',
      voiceDesc: 'string',
      voiceId: 'string',
      voiceName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

