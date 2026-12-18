/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'ie 6',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          font-variant-ligatures: normal;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.font-variant-ligatures',
        '"font-variant-ligatures" property',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-ligatures',
      ),
    },
    {
      code: stripIndent`
        #id {
          font-variant-ligatures: normal;
        }
      `,
      line: 2,
      column: 27,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.font-variant-ligatures.normal',
        '"normal" value specified as font-variant-ligatures',
        'IE 6',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant-ligatures',
      ),
    },
  ],
});
