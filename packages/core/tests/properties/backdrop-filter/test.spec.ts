/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [
    true,
    {
      browserslist: 'chrome 75',
    },
  ],
  reject: [
    {
      code: stripIndent`
        #id {
          backdrop-filter: none;
        }
      `,
      line: 2,
      column: 3,
      endLine: 2,
      endColumn: 18,
      message: messages.rejected(
        'properties.backdrop-filter',
        '"backdrop-filter" property',
        'Chrome 75',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backdrop-filter',
      ),
    },
    {
      code: stripIndent`
        #id {
          backdrop-filter: none;
        }
      `,
      line: 2,
      column: 20,
      endLine: 2,
      endColumn: 24,
      message: messages.rejected(
        'properties.backdrop-filter.none',
        '"none" value specified as backdrop-filter',
        'Chrome 75',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/backdrop-filter',
      ),
    },
  ],
});
