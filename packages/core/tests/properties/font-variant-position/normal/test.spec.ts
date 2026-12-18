import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.font-variant-position'] }, browserslist: 'chrome 116' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-variant-position: normal(1px);
        }
      `,
      column: 26,
      endColumn: 37,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-variant-position.normal',
        '"normal()" function specified as font-variant-position',
        'Chrome 116',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-position',
      ),
    },
  ],
});
