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
        features: ['properties.font-variant'],
      },
      browserslist: 'ie 8',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          font-variant: common-ligatures;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 33,
      message: messages.rejected(
        'properties.font-variant.common-ligatures',
        '"common-ligatures" value specified as font-variant',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/font-variant',
      ),
    },
  ],
});
