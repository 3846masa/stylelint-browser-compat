import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.font-feature-settings'] }, browserslist: 'chrome 15' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-feature-settings: normal(1px);
        }
      `,
      column: 26,
      endColumn: 37,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-feature-settings.normal',
        '"normal()" function specified as font-feature-settings',
        'Chrome 15',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-feature-settings',
      ),
    },
  ],
});
