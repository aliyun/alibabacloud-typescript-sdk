// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RuleTestDialogueContent extends $dara.Model {
  /**
   * @remarks
   * Start Time in long
   */
  begin?: number;
  /**
   * @remarks
   * Start Time in long
   */
  beginTime?: number;
  /**
   * @remarks
   * Emotion energy value
   */
  emotionValue?: number;
  /**
   * @remarks
   * End time in long
   */
  end?: number;
  /**
   * @remarks
   * Hour, minute, second
   */
  hourMinSec?: string;
  /**
   * @remarks
   * Identity
   */
  identity?: string;
  /**
   * @remarks
   * Role
   */
  role?: string;
  /**
   * @remarks
   * Silence duration
   */
  silenceDuration?: number;
  /**
   * @remarks
   * Speech rate
   */
  speechRate?: number;
  /**
   * @remarks
   * Dialogue
   */
  words?: string;
  static names(): { [key: string]: string } {
    return {
      begin: 'Begin',
      beginTime: 'BeginTime',
      emotionValue: 'EmotionValue',
      end: 'End',
      hourMinSec: 'HourMinSec',
      identity: 'Identity',
      role: 'Role',
      silenceDuration: 'SilenceDuration',
      speechRate: 'SpeechRate',
      words: 'Words',
    };
  }

  static types(): { [key: string]: any } {
    return {
      begin: 'number',
      beginTime: 'number',
      emotionValue: 'number',
      end: 'number',
      hourMinSec: 'string',
      identity: 'string',
      role: 'string',
      silenceDuration: 'number',
      speechRate: 'number',
      words: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class RuleTestDialogue extends $dara.Model {
  /**
   * @remarks
   * Content
   */
  content?: RuleTestDialogueContent[];
  /**
   * @remarks
   * Conversation ID
   */
  id?: number;
  /**
   * @remarks
   * Conversation Name
   */
  name?: string;
  /**
   * @remarks
   * group
   */
  userGroup?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      id: 'Id',
      name: 'Name',
      userGroup: 'UserGroup',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: { 'type': 'array', 'itemType': RuleTestDialogueContent },
      id: 'number',
      name: 'string',
      userGroup: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.content)) {
      $dara.Model.validateArray(this.content);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

