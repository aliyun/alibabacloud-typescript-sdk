// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAppTranslateConfigResponseBodyModuleBilling extends $dara.Model {
  /**
   * @remarks
   * The maximum number of languages. A value of null indicates no limit.
   * 
   * @example
   * 3
   */
  maxLanguageCount?: number;
  /**
   * @remarks
   * The billing mode. Valid values: None, PerLanguageInspiration, and PerToken.
   * 
   * @example
   * PerToken
   */
  mode?: string;
  /**
   * @remarks
   * Specifies whether actual charges apply to newly enabled and unlocked languages in this request.
   * 
   * @example
   * false
   */
  shouldCharge?: boolean;
  /**
   * @remarks
   * The list of unlocked or exempted language codes.
   */
  unlockedLanguages?: string[];
  static names(): { [key: string]: string } {
    return {
      maxLanguageCount: 'MaxLanguageCount',
      mode: 'Mode',
      shouldCharge: 'ShouldCharge',
      unlockedLanguages: 'UnlockedLanguages',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxLanguageCount: 'number',
      mode: 'string',
      shouldCharge: 'boolean',
      unlockedLanguages: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.unlockedLanguages)) {
      $dara.Model.validateArray(this.unlockedLanguages);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAppTranslateConfigResponseBodyModuleLanguages extends $dara.Model {
  /**
   * @remarks
   * The compatible legacy codes or aliases.
   */
  aliases?: string[];
  /**
   * @remarks
   * The standard BCP-47 language code.
   * 
   * @example
   * en-US
   */
  code?: string;
  /**
   * @remarks
   * The English name of the language.
   * 
   * @example
   * English
   */
  englishName?: string;
  /**
   * @remarks
   * Indicates whether the language is commonly used.
   * 
   * @example
   * true
   */
  isCommon?: boolean;
  /**
   * @remarks
   * The native name of the language.
   * 
   * @example
   * English
   */
  nativeName?: string;
  /**
   * @remarks
   * The Chinese name of the language.
   * 
   * @example
   * 英语
   */
  zhName?: string;
  static names(): { [key: string]: string } {
    return {
      aliases: 'Aliases',
      code: 'Code',
      englishName: 'EnglishName',
      isCommon: 'IsCommon',
      nativeName: 'NativeName',
      zhName: 'ZhName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aliases: { 'type': 'array', 'itemType': 'string' },
      code: 'string',
      englishName: 'string',
      isCommon: 'boolean',
      nativeName: 'string',
      zhName: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.aliases)) {
      $dara.Model.validateArray(this.aliases);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAppTranslateConfigResponseBodyModule extends $dara.Model {
  /**
   * @remarks
   * The translation billing pre-check information.
   */
  billing?: GetAppTranslateConfigResponseBodyModuleBilling;
  /**
   * @remarks
   * The display mode of the frontend switcher. Valid values: floating, selector, and preset.
   * 
   * @example
   * floating
   */
  displayMode?: string;
  /**
   * @remarks
   * Indicates whether the translation feature is enabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The catalog of supported languages.
   */
  languages?: GetAppTranslateConfigResponseBodyModuleLanguages[];
  /**
   * @remarks
   * Specifies whether to skip real-time translation when a crawler user agent (UA) is matched.
   * 
   * @example
   * false
   */
  skipBotTranslate?: boolean;
  /**
   * @remarks
   * The standard code of the website source language.
   * 
   * @example
   * zh-CN
   */
  sourceLanguage?: string;
  /**
   * @remarks
   * The list of standard codes for enabled target languages.
   */
  targetLanguages?: string[];
  /**
   * @remarks
   * The target DOM CSS selector when the displayMode is set to selector.
   * 
   * @example
   * #lang-switch
   */
  targetSelector?: string;
  static names(): { [key: string]: string } {
    return {
      billing: 'Billing',
      displayMode: 'DisplayMode',
      enabled: 'Enabled',
      languages: 'Languages',
      skipBotTranslate: 'SkipBotTranslate',
      sourceLanguage: 'SourceLanguage',
      targetLanguages: 'TargetLanguages',
      targetSelector: 'TargetSelector',
    };
  }

  static types(): { [key: string]: any } {
    return {
      billing: GetAppTranslateConfigResponseBodyModuleBilling,
      displayMode: 'string',
      enabled: 'boolean',
      languages: { 'type': 'array', 'itemType': GetAppTranslateConfigResponseBodyModuleLanguages },
      skipBotTranslate: 'boolean',
      sourceLanguage: 'string',
      targetLanguages: { 'type': 'array', 'itemType': 'string' },
      targetSelector: 'string',
    };
  }

  validate() {
    if(this.billing && typeof (this.billing as any).validate === 'function') {
      (this.billing as any).validate();
    }
    if(Array.isArray(this.languages)) {
      $dara.Model.validateArray(this.languages);
    }
    if(Array.isArray(this.targetLanguages)) {
      $dara.Model.validateArray(this.targetLanguages);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAppTranslateConfigResponseBody extends $dara.Model {
  /**
   * @remarks
   * The access denied details.
   * 
   * @example
   * {}
   */
  accessDeniedDetail?: string;
  /**
   * @remarks
   * Indicates whether retries are allowed.
   * 
   * @example
   * False
   */
  allowRetry?: boolean;
  /**
   * @remarks
   * The application name.
   * 
   * @example
   * dewuApp
   */
  appName?: string;
  /**
   * @remarks
   * The dynamic error code.
   * 
   * @example
   * ERROR-oo1
   */
  dynamicCode?: string;
  /**
   * @remarks
   * The dynamic error message, which is used to replace `%s` in the **ErrMessage** response parameter.
   * > If **ErrMessage** returns **The Value of Input Parameter %s is not valid** and **DynamicMessage** returns **DtsJobId**, it indicates that the **DtsJobId** request parameter is invalid.
   * 
   * @example
   * SYSTEM_ERROR
   */
  dynamicMessage?: string;
  /**
   * @remarks
   * The error arguments returned.
   */
  errorArgs?: any[];
  /**
   * @remarks
   * The response data.
   */
  module?: GetAppTranslateConfigResponseBodyModule;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 6C6B99AC-39EC-5350-874C-204128C905E6
   */
  requestId?: string;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * SYSTEM.ERROR
   */
  rootErrorCode?: string;
  /**
   * @remarks
   * The exception message.
   * 
   * @example
   * System exception
   */
  rootErrorMsg?: string;
  /**
   * @remarks
   * The reserved parameter.
   * 
   * @example
   * True
   */
  synchro?: boolean;
  static names(): { [key: string]: string } {
    return {
      accessDeniedDetail: 'AccessDeniedDetail',
      allowRetry: 'AllowRetry',
      appName: 'AppName',
      dynamicCode: 'DynamicCode',
      dynamicMessage: 'DynamicMessage',
      errorArgs: 'ErrorArgs',
      module: 'Module',
      requestId: 'RequestId',
      rootErrorCode: 'RootErrorCode',
      rootErrorMsg: 'RootErrorMsg',
      synchro: 'Synchro',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessDeniedDetail: 'string',
      allowRetry: 'boolean',
      appName: 'string',
      dynamicCode: 'string',
      dynamicMessage: 'string',
      errorArgs: { 'type': 'array', 'itemType': 'any' },
      module: GetAppTranslateConfigResponseBodyModule,
      requestId: 'string',
      rootErrorCode: 'string',
      rootErrorMsg: 'string',
      synchro: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.errorArgs)) {
      $dara.Model.validateArray(this.errorArgs);
    }
    if(this.module && typeof (this.module as any).validate === 'function') {
      (this.module as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

