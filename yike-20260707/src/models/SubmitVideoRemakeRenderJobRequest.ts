// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitVideoRemakeRenderJobRequest extends $dara.Model {
  /**
   * @remarks
   * Required. The input materials. This is a JSON string with the following structure:
   * 
   * - Medias (Array<Object>, required): The list of media assets. It must contain exactly one video object. This is not the entry point for batch remakes. It includes:
   *   - Type (String, required): The media asset type. Valid value: video (case-insensitive).
   *   - Url (String, mutually exclusive with MediaId): The URL of the original video. It must start with http:// or https:// and be up to 2,048 characters in length. Unregistered URLs are automatically registered as media assets.
   *   - MediaId (String, mutually exclusive with Url): The ID of the registered video media asset. If both Url and MediaId are provided, MediaId takes precedence.
   * 
   * @example
   * {
   *   "Medias": [
   *     {
   *       "Type": "video",
   *       "Url": "https://example.com/source.mp4"
   *     }
   *   ]
   * }
   */
  input?: string;
  /**
   * @remarks
   * Required. The remake parameters. This is a JSON string up to 65,536 characters in length. It has the following structure:
   * - Product (Object, conditionally required): The product replacement information. Required for structure-remake. For element-remake, at least one of Product, a non-empty AvatarList, or BackgroundImage must be provided.
   *   - OriginalProductName (String, required): The name of the product or brand in the original video.
   *   - NewProduct (Object, required): The new product information. ProductName, Description, and ProductImages are required. ProductImages is a non-empty array of HTTP(S) image URLs. ProductKnowledge, SellingPoints, OriginalPrice, CurrentPrice, and Discount are optional.
   * - AvatarList (Array<Object>, optional): The list of avatars to replace. Up to 5 items. For each item, NewAvatarImages is required and non-empty, supporting HTTP(S) URLs or image MediaIds. OriginalAvatarImage is optional for a single avatar and required for multiple avatars, and must be unique within the list. AvatarName is optional, up to 64 characters, and cannot contain leading or trailing spaces, line breaks, tabs, or parentheses.
   * - BackgroundImage (String, optional): Supported only for element-remake. The HTTP(S) URL of the background replacement image. Up to 2,048 characters in length.
   * - ReferenceAudio (String, optional): The HTTP(S) URL of the reference audio for resynthesizing the voiceover. Up to 2,048 characters in length. If provided along with RenderParams.TTS.VoiceUrl, the two values must be identical.
   * - VoiceoverLanguage (String, optional): The voiceover language. Valid values: zh, en, es, pt, fr, de, ja, ko, and ar. Default value: zh.
   * - AdditionalRequirements (String, optional): Additional remake requirements or the scope of element replacement. Up to 2,000 characters in length.
   * 
   * @example
   * {
   *   "Product": {
   *     "OriginalProductName": "Original product name",
   *     "NewProduct": {
   *       "ProductName": "New product name",
   *       "Description": "New product description",
   *       "ProductImages": [
   *         "https://example.com/product-front.png",
   *         "https://example.com/product-side.png"
   *       ],
   *       "ProductKnowledge": "Physical knowledge such as product material and usage instructions"
   *     }
   *   },
   *   "AvatarList": [
   *     {
   *       "OriginalAvatarImage": "https://example.com/original-avatar-a.png",
   *       "NewAvatarImages": [
   *         "https://example.com/new-avatar-a.png"
   *       ],
   *       "AvatarName": "New avatar A"
   *     },
   *     {
   *       "OriginalAvatarImage": "https://example.com/original-avatar-b.png",
   *       "NewAvatarImages": [
   *         "https://example.com/new-avatar-b.png"
   *       ],
   *       "AvatarName": "New avatar B"
   *     }
   *   ],
   *   "VoiceoverLanguage": "zh",
   *   "AdditionalRequirements": "Preserve the narrative and shot pacing, and do not add unverified selling points."
   * }
   */
  remakeParams?: string;
  /**
   * @remarks
   * Required. The remake type. No default value. Valid values:
   * - structure-remake: Structure remake. Regenerates content based on the narrative, shot sequence, and pacing of the original video.
   * - element-remake: Element remake. Replaces specified products, avatars, or backgrounds while preserving unspecified content as much as possible.
   * If this parameter is missing or an invalid value is provided, InvalidParameter is returned.
   * 
   * @example
   * element-remake
   */
  remakeType?: string;
  /**
   * @remarks
   * Required. The rendering parameters. This is a JSON string with the following structure:
   * 
   * - Resolution (String, required): The output resolution. Valid values: 720P and 1080P.
   * - AspectRatio (String, optional): The video aspect ratio. Valid values: 9:16, 16:9, and 1:1. Default value: 9:16.
   * - WithSubtitles (Boolean, optional): Specifies whether to additionally generate voiceover subtitles. Default value: shutdown.
   * - Lite (Boolean, optional): The lightweight rendering switch. A value of true enables the lightweight pattern. Default value: standard pattern.
   * - TTS (Object, optional): The speech synthesis configuration.
   *   - VoiceUrl (String, optional): The HTTP(S) URL of the reference voice. If specified, this voice is used for the voiceover throughout the entire video.
   * - Bgm (String, optional): The HTTP(S) URL or media asset ID of the background music.
   * 
   * @example
   * {
   *   "Resolution": "1080P",
   *   "AspectRatio": "9:16",
   *   "WithSubtitles": false,
   *   "Lite": false,
   *   "TTS": {
   *     "VoiceUrl": "https://example.com/voice.mp3"
   *   },
   *   "Bgm": "https://example.com/bgm.mp3"
   * }
   */
  renderParams?: string;
  /**
   * @remarks
   * The custom parameters. This is a JSON string that is passed through as-is in query and final-state callback results. The system reserves the NotifyAddress field for the callback URL, which is invoked after the task reaches its final state.
   * 
   * @example
   * {
   *   "NotifyAddress": "https://example.com/callback"
   * }
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      input: 'Input',
      remakeParams: 'RemakeParams',
      remakeType: 'RemakeType',
      renderParams: 'RenderParams',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      input: 'string',
      remakeParams: 'string',
      remakeType: 'string',
      renderParams: 'string',
      userData: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

