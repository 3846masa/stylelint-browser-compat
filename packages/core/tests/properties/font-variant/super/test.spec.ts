import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'chrome 109' }],
  reject: [
    {
      code: stripIndent`
        #id {
          font-variant: super;
        }
      `,
      column: 17,
      endColumn: 22,
      endLine: 2,
      line: 2,
      message: messages.rejected(
        'properties.font-variant.super',
        '"super" value specified as font-variant',
        'Chrome 109',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant',
      ),
    },
  ],
});
