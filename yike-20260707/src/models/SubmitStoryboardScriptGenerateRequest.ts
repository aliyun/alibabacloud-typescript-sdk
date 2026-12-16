// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitStoryboardScriptGenerateRequest extends $dara.Model {
  /**
   * @remarks
   * The virtual avatar.
   * 
   * @example
   * 17813820e2f7***301
   */
  avatarPortrait?: string;
  /**
   * @remarks
   * The target duration in seconds.
   * 
   * @example
   * 30
   */
  durationTargetSeconds?: string;
  /**
   * @remarks
   * Specifies whether to enable the avatar.
   * 
   * @example
   * true
   */
  enableAvatar?: string;
  /**
   * @remarks
   * Specifies whether to overwrite the existing shots. Default value: false. If this parameter is set to false and the existing shots are not empty, the request is rejected. If this parameter is set to true, the generated script overwrites the existing shots.
   * 
   * @example
   * true
   */
  overwriteShots?: boolean;
  /**
   * @remarks
   * The script generation parameters in JSON string format. For the default policy, the fields include theme, sellingPoints (array of selling points), shotCount (expected number of shots), and styleOverride. If not specified, the storyboard metadata is used by default. For the broadcast policy, the fields include TextType (a value of 1 is rejected; v1 only supports the voiceover script semantics, which is 2), TextContent (voiceover script text or HTTP/HTTPS URL, up to 10,000 characters), SubjectAnchor, VisualComposition, and ShotlistSpec (whitelist: financial and creator-talk).
   * 
   * @example
   * {"TextContent":"Welcome to today\"s financial news briefing. xxx, that is all for today\"s financial news briefing. Thank you for watching."}
   */
  scriptParams?: string;
  /**
   * @remarks
   * The routing key for the script generation policy. If not specified, the default policy is used. Valid values: briefing-voiceover (news voiceover) and creator-talk (creator talk). Invalid values are rejected.
   * 
   * @example
   * briefing-voiceover
   */
  scriptType?: string;
  /**
   * @remarks
   * The storyboard ID returned by CreateStoryboard.
   * 
   * This parameter is required.
   * 
   * @example
   * xxx134xxx
   */
  storyboardId?: string;
  /**
   * @remarks
   * The text content entered by the user.
   * 
   * @example
   * script
   */
  textContent?: string;
  /**
   * @remarks
   * The text type.
   * 
   * @example
   * query
   */
  textType?: string;
  /**
   * @remarks
   * The user materials.
   * 
   * @example
   * 12312312***
   */
  userMaterials?: string;
  static names(): { [key: string]: string } {
    return {
      avatarPortrait: 'AvatarPortrait',
      durationTargetSeconds: 'DurationTargetSeconds',
      enableAvatar: 'EnableAvatar',
      overwriteShots: 'OverwriteShots',
      scriptParams: 'ScriptParams',
      scriptType: 'ScriptType',
      storyboardId: 'StoryboardId',
      textContent: 'TextContent',
      textType: 'TextType',
      userMaterials: 'UserMaterials',
    };
  }

  static types(): { [key: string]: any } {
    return {
      avatarPortrait: 'string',
      durationTargetSeconds: 'string',
      enableAvatar: 'string',
      overwriteShots: 'boolean',
      scriptParams: 'string',
      scriptType: 'string',
      storyboardId: 'string',
      textContent: 'string',
      textType: 'string',
      userMaterials: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

