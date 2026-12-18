/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      allow: {
        features: ['properties.font-language-override'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          font-language-override: normal;
        }
      `,
      line: 2,
      column: 27,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.font-language-override.normal',
        '"normal" value specified as font-language-override',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-language-override',
      ),
    },
  ],
});
